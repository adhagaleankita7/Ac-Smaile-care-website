# AC Smiles Dental Care

A responsive, Vercel-ready Next.js website redesign for AC Smiles Dental Care in Manish Nagar, Nagpur.

## Run locally

Requires Node.js 20.9 or later and npm.

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Open `http://localhost:3000`.
4. Check a production build with `npm run build` and serve it using `npm start`.

## Appointment requests

There is no clinic booking API configured in this project. The validated form prepares a message and opens WhatsApp for the patient to send; AC Smiles confirms the appointment time. No patient information is submitted to a website backend. Call and email links are also provided.

## Verified clinic details

- AC Smiles Dental Care, Plot No. 2 & 3, Swami Krupa Heights, near T point, opposite AB's Gym, Manish Nagar, Somalwada, Nagpur 440015.
- Phone: +91 70208 19788 · Email: acsmiles31@gmail.com.
- Hours: 10 AM–2 PM and 5–9 PM; Sunday by prior appointment.
- Dentist: Dr. Anuja Chanekar, BDS (Dental Surgeon), Reg. No. A-50493.
- Clinic photography is loaded from the official AC Smiles website. Google Fonts are an optional external font enhancement with local serif and sans-serif fallbacks.

## Deployment

Import the repository into Vercel and use the default Next.js build settings. No environment variables are required. The appointment enquiry is WhatsApp-based until a verified booking backend is connected.
