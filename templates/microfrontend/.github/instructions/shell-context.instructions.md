---
applyTo:
  - "templates/microfrontend/**/packages/shell-context/**"
  - "templates/microfrontend/**/src/**/Shell*.{ts,tsx}"
  - "templates/microfrontend/**/src/**/useShell*.{ts,tsx}"
---

# Shell Context Conventions

The Shell Context system enables communication between host and remotes via React Context and event bus.

## Key Components

### ShellProvider (Host Only)
Always wrap the host app:
```tsx
// apps/host/src/app/layout.tsx
import { ShellProvider } from '@repo/shell-context';

function RootLayout({ children }: { children: ReactNode }) {
  const shellServices = {
    auth: useAuthService(),
    theme: useThemeService(),
    navigation: useNavigationService(),
    notification: useNotificationService(),
  };

  return (
    <ShellProvider services={shellServices}>
      {children}
    </ShellProvider>
  );
}
```

### useShell Hook (Remotes)
Always check for null in remotes:
```tsx
import { useShell } from '@repo/shell-context';

function RemoteComponent() {
  const shell = useShell();
  
  // Always check shell availability
  if (!shell) {
    return <div>Loading shell services...</div>;
  }

  return (
    <div>
      <h1>User: {shell.auth.user?.name}</h1>
      <button onClick={() => shell.notification.success('Success!')}>
        Notify
      </button>
    </div>
  );
}
```

### Standalone Provider (Development)
Provide fallback for remote development:
```tsx
// apps/remote-*/src/app/App.tsx
import { StandaloneShellProvider, useShell } from '@repo/shell-context';

function App() {
  const shell = useShell();
  
  if (!shell) {
    return (
      <StandaloneShellProvider>
        <AppContent />
      </StandaloneShellProvider>
    );
  }
  
  return <AppContent />;
}
```

## Shell Services

### Core Services
- `auth` — User, roles, authentication
- `navigation` — Programmatic routing
- `theme` — Theme and branding
- `notification` — Toast messages

### Typical Usage
```tsx
const shell = useShell();

// Auth
const isAdmin = shell.auth.hasRole('admin');
const userName = shell.auth.user?.name;

// Navigation
shell.navigation.navigate('/dashboard');
shell.navigation.goBack();

// Notifications
shell.notification.success('User created');
shell.notification.error('Failed to save');

// Theme
shell.theme.setTheme('dark');
```

## Event Bus

### Publishing Events
```tsx
import { eventBus } from '@repo/shell-context';

eventBus.publish('data.updated', {
  entityId: '123',
  entityType: 'user',
  timestamp: Date.now(),
});
```

### Subscribing to Events
Always cleanup subscriptions:
```tsx
useEffect(() => {
  const unsubscribe = eventBus.subscribe('data.updated', (payload) => {
    console.log('Data updated:', payload);
  });

  return unsubscribe; // Cleanup on unmount
}, []);
```

### Event Naming
Use hierarchical naming:
- `user.created`, `user.updated`, `user.deleted`
- `navigation.changed`
- `theme.updated`
- `notification.dismissed`

## Error Handling

Always handle missing shell services:
```tsx
function RemoteComponent() {
  const shell = useShell();
  
  if (!shell) {
    return (
      <div className="p-4 bg-yellow-50 rounded-md">
        <p>This feature requires shell services.</p>
      </div>
    );
  }
  
  // Normal component logic
  return <NormalComponent shell={shell} />;
}
```

## Performance

### Memoize Shell Services
Prevent unnecessary re-renders:
```tsx
const shellServices = useMemo(() => ({
  auth: authService,
  theme: themeService,
  notification: notificationService,
  navigation: navigationService,
}), [authService, themeService, notificationService, navigationService]);
```

## Testing

Provide mock services:
```tsx
const mockShellServices: ShellServices = {
  auth: {
    user: { id: '1', name: 'Test User', roles: ['user'] },
    isAuthenticated: true,
    hasRole: (role: string) => role === 'user',
    hasAnyRole: (roles: string[]) => roles.includes('user'),
    logout: vi.fn(),
  },
  // ... other services
};

render(
  <ShellProvider services={mockShellServices}>
    <ComponentUnderTest />
  </ShellProvider>
);
```

## Common Mistakes
- Never assume shell is always available — always check for null
- Never forget to cleanup event subscriptions — causes memory leaks
- Never mutate shell service objects — they're read-only from remote perspective
- Never forget StandaloneShellProvider — remotes won't work in development