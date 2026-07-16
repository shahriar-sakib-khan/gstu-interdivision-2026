'use server';

import { prisma } from './prisma';
import bcrypt from 'bcryptjs';
import { createSession, deleteSession } from './auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { error: 'Username and password are required' };
  }

  const admin = await prisma.admin.findUnique({
    where: { username },
  });

  if (!admin) {
    return { error: 'Invalid credentials' };
  }

  const isValid = await bcrypt.compare(password, admin.passwordHash);
  if (!isValid) {
    return { error: 'Invalid credentials' };
  }

  await createSession({ userId: admin.id, username: admin.username });
  return { success: true };
}

export async function logoutAction() {
  await deleteSession();
  redirect('/admin/login');
}

export async function updateMatchAction(id: string, formData: FormData) {
  const time = formData.get('time') as string;
  const status = formData.get('status') as string;
  const homeScore = parseInt(formData.get('homeScore') as string) || 0;
  const awayScore = parseInt(formData.get('awayScore') as string) || 0;
  const motm = formData.get('motm') as string;

  await prisma.match.update({
    where: { id },
    data: {
      time,
      status,
      homeScore,
      awayScore,
      motm: motm || null,
    },
  });

  revalidatePath('/');
  revalidatePath('/standings');
  revalidatePath('/stats');
  revalidatePath('/admin');
  revalidatePath(`/admin/match/${id}`);
}

function titleCase(str: string) {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function addGoalAction(matchId: string, teamType: string, playerName: string, count: number) {
  const cleanName = titleCase(playerName.trim());
  if (!cleanName) return;
  
  await prisma.goal.create({
    data: {
      matchId,
      teamType,
      playerName: cleanName,
      count,
    }
  });

  revalidatePath(`/admin/match/${matchId}`);
  revalidatePath('/');
  revalidatePath('/stats');
}

export async function removeGoalAction(goalId: string, matchId: string) {
  await prisma.goal.delete({
    where: { id: goalId }
  });

  revalidatePath(`/admin/match/${matchId}`);
  revalidatePath('/');
  revalidatePath('/stats');
}

export async function getPlayerSuggestions() {
  const goals = await prisma.goal.findMany({
    select: { playerName: true },
    distinct: ['playerName']
  });
  return goals.map(g => g.playerName);
}
