import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatarInitials: string;
  avatarColor: string;
  phone: string;
  location: string;
  bio: string;
  joinedDate: string;
  twoFactorEnabled: boolean;
  apiKey: string;
}

export const PRESET_USERS: UserProfile[] = [
  {
    id: 'user_1',
    name: 'Dr. J. Davis',
    email: 'j.davis@sbianalytics.com',
    role: 'Lead Intelligence Officer',
    department: 'Strategic Market Intelligence',
    avatarInitials: 'JD',
    avatarColor: 'from-sky-500 to-indigo-600',
    phone: '+1 (555) 482-9012',
    location: 'San Francisco, CA (HQ)',
    bio: 'Lead strategist specializing in natural language opinion mining, digital customer footprint analytics, and predictive market telemetry for Fortune 500 decision support.',
    joinedDate: 'March 2024',
    twoFactorEnabled: true,
    apiKey: 'sbi_live_9f83a09b4d8e7c1122aef98'
  },
  {
    id: 'user_2',
    name: 'Dr. S. Renuga',
    email: 's.renuga@sbianalytics.edu',
    role: 'Professor & Research Director',
    department: 'Programming Dept. & Data Mining Lab',
    avatarInitials: 'SR',
    avatarColor: 'from-teal-500 to-emerald-600',
    phone: '+91 94440 12345',
    location: 'Chennai, India',
    bio: 'Academic supervisor and research mentor specializing in distributed data warehousing, high-dimensional web mining algorithms, and educational AI analytics.',
    joinedDate: 'January 2024',
    twoFactorEnabled: true,
    apiKey: 'sbi_live_447aa192bf00cd31998ec4'
  },
  {
    id: 'user_3',
    name: 'Sasikumar S',
    email: 'sasikumar.s@sbianalytics.team',
    role: 'Lead Systems Analyst (Team 10)',
    department: 'Data Warehousing & Mining',
    avatarInitials: 'SK',
    avatarColor: 'from-purple-500 to-pink-600',
    phone: '+91 98840 56789',
    location: 'Project Lead Office',
    bio: 'Lead engineer architecting the end-to-end Social and Business Intelligence pipeline with React 19, Tailwind CSS, and statistical NLP models.',
    joinedDate: 'October 2024',
    twoFactorEnabled: false,
    apiKey: 'sbi_live_771ef890ca1188339102dd'
  }
];

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  login: (email: string, role?: string) => boolean;
  loginWithPreset: (userId: string) => void;
  logout: () => void;
  updateUser: (updatedFields: Partial<UserProfile>) => void;
  generateNewApiKey: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const saved = localStorage.getItem('sbi_is_authenticated');
    if (saved !== null) return saved === 'true';
    return true; // Default logged in for seamless demo experience
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('sbi_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return PRESET_USERS[0];
  });

  useEffect(() => {
    localStorage.setItem('sbi_is_authenticated', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('sbi_user_profile', JSON.stringify(user));
  }, [user]);

  const login = (email: string, role?: string): boolean => {
    const foundPreset = PRESET_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    );
    if (foundPreset) {
      setUser(foundPreset);
    } else {
      // Create ad-hoc profile with entered email
      const namePart = email.split('@')[0];
      const capitalized = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      const initials = namePart.slice(0, 2).toUpperCase();
      setUser({
        id: `user_${Date.now()}`,
        name: capitalized || 'Enterprise User',
        email: email,
        role: role || 'Business Intelligence Analyst',
        department: 'Customer Analytics Division',
        avatarInitials: initials || 'EU',
        avatarColor: 'from-blue-600 to-cyan-500',
        phone: '+1 (555) 019-2831',
        location: 'Remote Workstation',
        bio: 'Enterprise analytics operator accessing sentiment feeds and trend intelligence dashboards.',
        joinedDate: 'November 2026',
        twoFactorEnabled: false,
        apiKey: `sbi_live_${Math.random().toString(36).substring(2, 15)}`
      });
    }
    setIsAuthenticated(true);
    return true;
  };

  const loginWithPreset = (userId: string) => {
    const preset = PRESET_USERS.find(u => u.id === userId) || PRESET_USERS[0];
    setUser(preset);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateUser = (updatedFields: Partial<UserProfile>) => {
    setUser(prev => ({
      ...prev,
      ...updatedFields,
      avatarInitials: updatedFields.name 
        ? updatedFields.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() 
        : prev.avatarInitials
    }));
  };

  const generateNewApiKey = () => {
    const newKey = `sbi_live_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    updateUser({ apiKey: newKey });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        loginWithPreset,
        logout,
        updateUser,
        generateNewApiKey
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
