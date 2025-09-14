import AppHeader from '../AppHeader';

export default function AppHeaderExample() {
  return (
    <AppHeader 
      onToggleTheme={() => console.log('Theme toggle clicked')}
    />
  );
}