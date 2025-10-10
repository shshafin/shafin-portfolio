import fs from 'fs';
import path from 'path';
import { marked } from 'marked';
import { Skills, Project, Experience, ContactInfo } from '@/types';
import { getMarkdownContent } from './markdown';

export function loadSkills(): Skills {
  const filePath = path.join(process.cwd(), 'data', 'skills.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

export function loadProjects(): Project[] {
  const filePath = path.join(process.cwd(), 'data', 'projects.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

export function loadExperience(): Experience[] {
  const filePath = path.join(process.cwd(), 'data', 'experience.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

export function loadContactInfo(): ContactInfo {
  const filePath = path.join(process.cwd(), 'data', 'contact.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

export async function loadAboutContent(): Promise<string> {
  const { content } = getMarkdownContent('about');
  return marked(content);
}

export async function loadEducationContent(): Promise<string> {
  const { content } = getMarkdownContent('education');
  return marked(content);
}
