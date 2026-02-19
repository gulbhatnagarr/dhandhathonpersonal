# Dhandhathon - Product Requirements Document

## Overview
Dhandhathon is a coding contest platform built for ServeSmile organization, targeting college students across India.

## Original Problem Statement
Build a coding contest platform with:
- Hero section with "धंधाTHON" branding in Indian truck art style
- About section for ServeSmile (national movement for economic empowerment)
- Contest categories: coding, marketing, social media promotion, web dev, app dev
- Rewards section with iPhone, MacBook, cash prizes, and internship opportunities
- User registration/login system
- Task browsing and submission for contestants

## Architecture
- **Frontend**: React 19 with TailwindCSS, shadcn/ui components
- **Backend**: FastAPI (Python) with JWT authentication
- **Database**: MongoDB
- **Design**: Indian Truck Art x Neo-Brutalist aesthetic

## User Personas
1. **College Students**: Primary users competing in challenges
2. **Admins**: Manage tasks and rewards (future enhancement)

## Core Requirements (Static)
1. Landing page with hero, about, events, rewards, footer
2. User authentication (register/login)
3. Protected tasks page for logged-in users
4. Task browsing with category/difficulty filters
5. Task submission functionality

## What's Been Implemented (Jan 2026)
- [x] Hero section with "धंधा" in Hindi + "THON" styling
- [x] Indian truck art visual design with vibrant colors
- [x] About ServeSmile section
- [x] 5 contest categories (coding, marketing, social_media, web_dev, app_dev)
- [x] Animated rewards section (iPhone, MacBook, Cash, Internship, Mentorship)
- [x] JWT-based user authentication
- [x] User registration with name, email, password, college, phone
- [x] Login functionality with token persistence
- [x] Tasks page with search and filters
- [x] Task detail modal with submission
- [x] Backend API with full CRUD for tasks, rewards, submissions
- [x] Sample data seeding

## P0 Features (Critical)
- [x] User registration/login
- [x] Task browsing
- [x] Task submission

## P1 Features (Important - Future)
- [ ] Admin dashboard for task/reward management
- [ ] Leaderboard
- [ ] User profile page with submission history
- [ ] Email notifications

## P2 Features (Nice to Have)
- [ ] Social login (Google)
- [ ] Team competitions
- [ ] Real-time notifications
- [ ] Certificate generation

## Next Tasks
1. Add admin panel for task/reward CRUD operations
2. Implement leaderboard based on points
3. Add user profile with submission history
4. Email notifications for submissions
