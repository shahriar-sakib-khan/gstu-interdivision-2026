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

export async function logoutAndRedirectToSiteAction() {
  await deleteSession();
  redirect('/');
}

export async function updateMatchAction(id: string, formData: FormData) {
  const date = formData.get('date') as string;
  const time = formData.get('time') as string;
  const status = formData.get('status') as string;
  const motm = formData.get('motm') as string;
  
  // For Semifinals/Finals, we might not pass homeTeam/awayTeam
  const homeTeam = formData.get('homeTeam') as string;
  const awayTeam = formData.get('awayTeam') as string;
  
  let formattedDate = date;
  if (date && date !== 'TBD' && date.includes('-')) {
    // Treat date as local date to prevent timezone shift.
    const [y, m, d] = date.split('-');
    const dObj = new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
    if (!isNaN(dObj.getTime())) {
      const day = dObj.getDate();
      const month = dObj.toLocaleString('en-US', { month: 'long' });
      const year = dObj.getFullYear();
      formattedDate = `${day} ${month} ${year}`;
    }
  }

  let formattedTime = time;
  if (time && time !== 'TBD' && time.includes(':') && !time.includes('AM') && !time.includes('PM')) {
    let [h, min] = time.split(':');
    let hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    formattedTime = `${hour}:${min} ${ampm}`;
  }

  const dataToUpdate: any = {
    time: formattedTime,
    status,
    motm: motm || null,
  };
  
  if (formattedDate) dataToUpdate.date = formattedDate;
  if (homeTeam) dataToUpdate.homeTeam = homeTeam;
  if (awayTeam) dataToUpdate.awayTeam = awayTeam;

  await prisma.match.update({
    where: { id },
    data: dataToUpdate,
  });

  revalidatePath('/');
  revalidatePath('/standings');
  revalidatePath('/stats');
  revalidatePath('/admin');
}

function titleCase(str: string) {
  return str
    .toLowerCase()
    .split(' ')
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function addGoalAction(matchId: string, teamType: string, playerName: string, count: number, isOwnGoal: boolean = false) {
  const cleanName = titleCase(playerName.trim());
  if (!cleanName) return;
  
  await prisma.goal.create({
    data: {
      matchId,
      teamType,
      playerName: cleanName,
      count,
      isOwnGoal,
    }
  });

  await recalculateMatchScore(matchId);

  revalidatePath(`/admin/match/${matchId}`);
  revalidatePath('/');
  revalidatePath('/stats');
  revalidatePath('/admin');
}

export async function removeGoalAction(goalId: string, matchId: string) {
  await prisma.goal.delete({
    where: { id: goalId }
  });

  await recalculateMatchScore(matchId);

  revalidatePath(`/admin/match/${matchId}`);
  revalidatePath('/');
  revalidatePath('/stats');
}

export async function getPlayerSuggestions() {
  const goals = await prisma.goal.findMany({
    select: { playerName: true },
    distinct: ['playerName']
  });
  return goals.map((g: any) => g.playerName);
}

async function recalculateMatchScore(matchId: string) {
  const goals = await prisma.goal.findMany({ where: { matchId } });
  let homeScore = 0;
  let awayScore = 0;
  for (const g of goals) {
    if (g.teamType === 'HOME') homeScore += g.count;
    if (g.teamType === 'AWAY') awayScore += g.count;
  }
  await prisma.match.update({ 
    where: { id: matchId }, 
    data: { homeScore, awayScore } 
  });
}
