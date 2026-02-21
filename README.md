# ClassTrack - Attendance Management PWA

A Progressive Web App designed specifically for Class Representatives (CRs) to streamline the attendance management process in college classrooms.

## Features

- 🔐 **Google Authentication** - Secure login with Gmail accounts
- 📊 **Student Management** - Upload and manage student data via Excel files
- 📚 **Subject Management** - Configure multiple subjects and lectures
- ✅ **Digital Attendance** - Mark attendance with an intuitive interface
- 📄 **PDF Export** - Generate professional attendance reports
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Mobile-First** - Optimized for mobile devices
- 🔄 **Offline Support** - Works offline with data sync when online

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Supabase (Authentication, Database, Real-time)
- **PWA**: Service Workers, Web App Manifest
- **PDF Generation**: jsPDF
- **Excel Processing**: xlsx library

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ClassTrack
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor in your Supabase dashboard
3. Run the SQL commands from `supabase-setup.sql` to create the database schema
4. Go to Authentication > Settings and enable Google OAuth
5. Configure Google OAuth with your Google Cloud Console credentials
6. Copy your Supabase URL and anon key

### 4. Environment Configuration

1. Copy `env.example` to `.env.local`
2. Fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000` (for development)
   - `https://your-domain.com` (for production)
   - Your Supabase auth callback URL
6. Copy Client ID and Secret to Supabase Auth settings

### 6. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Database Schema

The application uses the following main tables:

- **profiles** - User profile information
- **students** - Student data (names, roll numbers)
- **subjects** - Subject configuration
- **attendance_records** - Attendance history with detailed data

## Usage

### First Time Setup

1. Sign in with your Google account
2. Complete your profile (name, class, section)
3. Upload Excel file with student data
4. Configure subjects and lectures
5. Start taking attendance!

### Taking Attendance

1. Select subject and lecture number from home screen
2. Mark students present/absent using checkboxes
3. Complete attendance and export PDF if needed

### Managing Data

- Update student data via Settings > Student Data
- Modify subjects via Settings > Subject Management
- Edit profile information via Profile > Edit Profile

## File Formats

### Excel Upload Format

The Excel file should contain:
- **Column 1**: Student names
- **Column 2**: Roll numbers
- Supported formats: `.xlsx`, `.xls`, `.csv`

Example:
```
Name          | Roll Number
John Doe      | R001
Jane Smith    | R002
```

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Set environment variables in Vercel dashboard

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Set environment variables in Netlify dashboard

## PWA Features

- **Installable** - Can be installed on mobile devices
- **Offline Support** - Works without internet connection
- **Push Notifications** - Ready for future notification features
- **Background Sync** - Syncs data when connection is restored

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (iOS 11.3+)
- Samsung Internet

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please contact your institution's IT department or the ClassTrack administrator.

## Version History

- **v1.0.0** - Initial release with core attendance management features


