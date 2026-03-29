# Passport Application Experience Redesign

This project is a high-fidelity web application implementation of a modernized passport application flow, focusing on clarity, structure, and a premium user experience.

## ✨ UX & Product Thinking Improvements
1. **Multi-step Guided Wizard**: Instead of a monolithic daunting form, the application is divided into digestable steps (Personal Info, Address, Documents, Appointment).
2. **Auto-save & Cloud Syncing**: Progress is saved to the cloud automatically 2 seconds after the user stops typing, ensuring no data loss and reducing anxiety.
3. **Document Clarity**: The required documents list is contextualized and dynamically shown. The upload interface is simplified with drag-and-drop.
4. **PDF Cloud Export**: Upon successful submission, applicants receive a final confirmation containing an Application ID and a downloadable Print/PDF receipt for their physical appointments.
5. **Clean Minimalistic Visuals**: Utilizing a whitespace-heavy design system powered by Tailwind CSS to reduce cognitive load, paired with smooth micro-animations.

## 🛠 Tech Stack
- **Frontend**: React.js, Tailwind CSS, React Router, jsPDF, Axios. (Chosen for rapid UI composition, modularity, and easy PDF generation on the client-side).
- **Backend**: Node.js, Express, MongoDB/Mongoose. (Chosen for quick API scaffolding and schema flexibility for long drafted multi-step forms).

## 🚀 Setup Instructions

1. **Prerequisites**: Ensure you have Node.js and MongoDB installed locally.
2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Ensure MongoDB is running locally
   npm start
   # The backend will run on http://localhost:5000
   # A demo user 'hire-me@anshumat.org' will be automatically seeded!
   ```
3. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm start
   # The frontend will run on http://localhost:3000
   ```

## 🔐 Demo Login (Mandatory Evaluation User)
For evaluation, use the automatically seeded demo user:
- **Email**: `hire-me@anshumat.org`
- **Password**: `HireMe@2025!`

## 📁 Repository Structure
```text
/frontend  -> React UI, Pages, Components, API services
/backend   -> Express Server, Mongoose Models, Controllers, Auth logic
README.md  -> Approach explanation and documentation
```

Submission built with care to demonstrate full-stack product thinking and end-to-end user satisfaction!
