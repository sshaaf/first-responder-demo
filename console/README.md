# Emergency Console

A modern emergency response management system built with Next.js 14, React 18, and TypeScript.

## 🚀 Features

- **Real-time Dashboard**: Monitor incidents, responders, and missions in real-time
- **Interactive Map**: Visualize emergency data using Mapbox GL
- **Mission Management**: Track and manage emergency response missions
- **Incident Tracking**: Monitor incident status and priority levels
- **Responder Management**: Track responder locations and availability
- **Priority Zones**: Define and monitor emergency priority areas
- **Shelter Management**: Track shelter capacity and availability
- **Authentication**: Secure access with Keycloak integration

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet with OpenStreetMap
- **Authentication**: Keycloak
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: Lucide React
- **State Management**: React Hooks

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Keycloak server (optional for development)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd emergency-console
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Copy the example environment file and configure your settings:

```bash
cp env.example .env.local
```

Update `.env.local` with your configuration:

```env
# Keycloak Configuration (optional for development)
NEXT_PUBLIC_KEYCLOAK_URL=http://localhost:8080
NEXT_PUBLIC_KEYCLOAK_REALM=master
NEXT_PUBLIC_KEYCLOAK_CLIENT_ID=emergency-console

# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── home/              # Main application pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── providers/         # Context providers
│   ├── Dashboard.tsx      # Main dashboard
│   ├── Map.tsx            # Interactive map
│   └── ...                # Other components
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript type definitions
├── lib/                    # Utility functions
└── assets/                 # Static assets
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🗺️ Map Configuration

The application uses Leaflet with OpenStreetMap for interactive maps. This is completely free and doesn't require any API keys or accounts.

## 🔐 Authentication

The application integrates with Keycloak for authentication. To set up:

1. Install and configure Keycloak
2. Create a new realm and client
3. Update the environment variables with your Keycloak configuration

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🎨 Customization

### Styling
- Uses Tailwind CSS for styling
- Custom color scheme defined in `tailwind.config.js`
- Component-specific styles in individual component files

### Components
- Modular component architecture
- Reusable UI components
- Custom hooks for data management

## 🚧 Development Notes

### Mock Data
The application currently uses mock data for development. To integrate with real APIs:

1. Update the custom hooks in `src/hooks/`
2. Replace mock data with actual API calls
3. Update environment variables with API endpoints

### Keycloak Integration
For development without Keycloak:
1. Comment out the KeycloakProvider in `src/app/layout.tsx`
2. Update the authentication logic in components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔄 Migration from Angular

This project was migrated from Angular 8 to Next.js 14. Key changes include:

- **Routing**: Angular Router → Next.js App Router
- **Components**: Angular Components → React Components
- **Services**: Angular Services → React Hooks
- **State Management**: RxJS → React Hooks
- **Styling**: Angular Material + Bootstrap → Tailwind CSS
- **Build System**: Angular CLI → Next.js

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.
