// @types/react-native-voice.d.ts
declare module '@react-native-voice/voice' {
  export interface SpeechResultsEvent {
    value?: string[];
  }

  export interface SpeechErrorEvent {
    error: {
      message: string;
      code: string;
    };
  }

  export function start(locale: string): Promise<void>;
  export function destroy(): Promise<void>;
  export function removeAllListeners(): void;

  export var onSpeechResults: ((e: SpeechResultsEvent) => void) | null;
  export var onSpeechError: ((e: SpeechErrorEvent) => void) | null;
}
