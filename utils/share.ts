import { Share } from 'react-native';
export * from './shareFormatter';

/**
 * Opens native OS share sheet using React Native Share API.
 * Works 100% offline with no network calls.
 */
export async function shareGameResult(text: string): Promise<boolean> {
  try {
    const result = await Share.share({
      message: text,
      title: 'Sum Sweep Result',
    });
    return result.action === Share.sharedAction;
  } catch {
    return false;
  }
}
