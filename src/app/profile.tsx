import { Redirect } from 'expo-router';

/** Profile became part of You. Old links still land there. */
export default function ProfileScreen() {
  return <Redirect href="/progress" />;
}
