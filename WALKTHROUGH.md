# TeamPulse: End-to-End User Walkthrough Scenario

This document details the end-to-end user journey across the TeamPulse platform, matching the reviewer scenario.

---

## Scenario Steps

### Step 1: Employee Sign-In & Authentication
- **Action**: Employee opens the SvelteKit frontend dashboard (`/`) and authenticates via the **Identity Service** (`POST /api/auth/login`).
- **Result**: Receives a secure JSON Web Token (JWT) establishing session context and role (`employee`).

### Step 2: Creating & Managing Personal/Shared Habits
- **Action**: Navigates to `/habits` (Habit Service).
- **Result**: User creates a new wellness habit (e.g., "Afternoon Hydration", target: 500ml, marked as *Team Shared* for challenge visibility).

### Step 3: Marking Activity Completed / Done / Missed
- **Action**: On the main Dashboard (`/`), the user clicks **"+ Log Activity"** for their hydration habit or daily walk.
- **Result**: The **Event Tracking Service** captures the activity completion event, updates streak counters (`🔥 7-day streak`), and publishes the event to AWS EventBridge.

### Step 4: AWS EventBridge & Lambda Automation
- **Action**: EventBridge routes the activity event to the **AWS Lambda streak calculator**.
- **Result**: Streak counters are recalculated, badges are awarded asynchronously, and challenge progress updates are pushed.

### Step 5: Viewing Analytics & Privacy Safeguards
- **Action**: User (or Manager) navigates to `/analytics` (Insight Service).
- **Result**: 
  - Employees view personal stats and completion rates.
  - Managers view *strictly aggregated departmental trends* (total department steps, participation rate percent), ensuring zero exposure of personal wellness journals.

### Step 6: Personalized Recommendations
- **Action**: User visits the **Recommendations Page** (powered by the **Recommendation Microservice**, Port 4007).
- **Result**: Sees AI-driven timing suggestions (e.g., *"Optimal Hydration Window: Drinking 500ml at 10:30 AM boosts energy by 24%"*).
- **Action**: User clicks **Accept Recommendation**, which updates status and triggers notification messages.
