import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Play, Pause, Volume2 } from 'lucide-react';

type SoundType = 'classic' | 'high' | 'low' | 'chirp' | 'double' | 'soft';

export function FocusTimer() {
  const [interval, setInterval] = useState<number>(10); // Default 10 minutes
  const [isRunning, setIsRunning] = useState(false);
  const [displayTime, setDisplayTime] = useState('--:--');
  const [soundType, setSoundType] = useState<SoundType>('classic');
  
  // Refs for timer management
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextBeepTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);
  const isRunningRef = useRef<boolean>(false);

  // Initialize audio context
  const initializeAudio = async () => {
    if (!audioContextRef.current) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      audioContextRef.current = ctx;
    }
    return audioContextRef.current;
  };

  // Generate beep sound based on selected type
  const playBeep = async () => {
    try {
      const ctx = await initializeAudio();
      if (!ctx) return;

      switch (soundType) {
        case 'classic':
          await playClassicBeep(ctx);
          break;
        case 'high':
          await playHighBeep(ctx);
          break;
        case 'low':
          await playLowBeep(ctx);
          break;
        case 'chirp':
          await playChirpBeep(ctx);
          break;
        case 'double':
          await playDoubleBeep(ctx);
          break;
        case 'soft':
          await playSoftBeep(ctx);
          break;
        default:
          await playClassicBeep(ctx);
      }
    } catch (error) {
      console.error('Failed to play beep:', error);
    }
  };

  // Classic beep (800Hz sine wave)
  const playClassicBeep = async (ctx: AudioContext) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  };

  // High frequency beep (1200Hz)
  const playHighBeep = async (ctx: AudioContext) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.setValueAtTime(1200, ctx.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  };

  // Low frequency beep (400Hz)
  const playLowBeep = async (ctx: AudioContext) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.setValueAtTime(400, ctx.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.7);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.7);
  };

  // Chirp beep (frequency sweep from 600Hz to 1000Hz)
  const playChirpBeep = async (ctx: AudioContext) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.setValueAtTime(600, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(1000, ctx.currentTime + 0.4);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.02);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
  };

  // Double beep (two quick beeps)
  const playDoubleBeep = async (ctx: AudioContext) => {
    // First beep
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    
    osc1.frequency.setValueAtTime(800, ctx.currentTime);
    osc1.type = 'sine';
    
    gain1.gain.setValueAtTime(0, ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.01);
    gain1.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);
    
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.15);

    // Second beep (delayed)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    
    osc2.frequency.setValueAtTime(800, ctx.currentTime + 0.25);
    osc2.type = 'sine';
    
    gain2.gain.setValueAtTime(0, ctx.currentTime + 0.25);
    gain2.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.26);
    gain2.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    
    osc2.start(ctx.currentTime + 0.25);
    osc2.stop(ctx.currentTime + 0.4);
  };

  // Soft tone (triangle wave, lower volume)
  const playSoftBeep = async (ctx: AudioContext) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.frequency.setValueAtTime(600, ctx.currentTime);
    oscillator.type = 'triangle';
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.02);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.8);
  };

  // Generate random interval
  const getRandomInterval = () => {
    const minMs = 60 * 1000; // 1 minute minimum
    const maxMs = interval * 60 * 1000; // User set interval in ms
    return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  };

  // Timer loop using requestAnimationFrame
  const timerLoop = () => {
    if (!isRunningRef.current) return;

    const now = Date.now();
    const remaining = Math.max(0, nextBeepTimeRef.current - now);

    if (remaining <= 0) {
      // Time to beep! Schedule next and play beep
      const nextInterval = getRandomInterval();
      nextBeepTimeRef.current = Date.now() + nextInterval;
      playBeep();
      
      // Update display for new interval
      const minutes = Math.floor(nextInterval / 60000);
      const seconds = Math.floor((nextInterval % 60000) / 1000);
      setDisplayTime(`${minutes}:${seconds.toString().padStart(2, '0')}`);
    } else {
      // Update countdown display
      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      setDisplayTime(`${minutes}:${seconds.toString().padStart(2, '0')}`);
    }

    // Schedule next frame
    animationFrameRef.current = requestAnimationFrame(timerLoop);
  };

  const startTimer = async () => {
    await initializeAudio();
    
    // Schedule first beep
    const firstInterval = getRandomInterval();
    nextBeepTimeRef.current = Date.now() + firstInterval;
    
    setIsRunning(true);
    isRunningRef.current = true;
    
    // Start the timer loop
    timerLoop();
  };

  const stopTimer = () => {
    setIsRunning(false);
    isRunningRef.current = false;
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setDisplayTime('--:--');
    nextBeepTimeRef.current = 0;
  };

  const testBeep = async () => {
    await playBeep();
  };

  return (
    <Card className="p-8 w-full max-w-md mx-auto">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl">Focus Timer</h1>
          <p className="text-muted-foreground">Random beeps to help you stay focused</p>
        </div>

        {/* Interval Setting */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="interval">Max Interval</label>
            <span className="text-sm text-muted-foreground">{interval} min</span>
          </div>
          <input
            id="interval"
            type="range"
            min={1}
            max={25}
            step={1}
            value={interval || 10}
            onChange={(e) => {
              const value = parseInt(e.target.value);
              setInterval(isNaN(value) ? 10 : value);
            }}
            disabled={isRunning}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          />
          <p className="text-xs text-muted-foreground text-center">
            Beeps will occur randomly between 1 minute and {interval} minutes
          </p>
        </div>

        {/* Sound Selection */}
        <div className="space-y-4">
          <label htmlFor="sound-select">Beep Sound</label>
          <Select 
            value={soundType} 
            onValueChange={(value: SoundType) => setSoundType(value)}
            disabled={isRunning}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select sound type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="classic">Classic Beep</SelectItem>
              <SelectItem value="high">High Beep</SelectItem>
              <SelectItem value="low">Low Beep</SelectItem>
              <SelectItem value="chirp">Chirp</SelectItem>
              <SelectItem value="double">Double Beep</SelectItem>
              <SelectItem value="soft">Soft Tone</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Timer Display */}
        {isRunning && (
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Volume2 className="h-4 w-4" />
              <span className="text-sm">Next beep in</span>
            </div>
            <div className="text-3xl font-mono">
              {displayTime}
            </div>
          </div>
        )}

        {/* Test Beep Button */}
        {!isRunning && (
          <div className="text-center">
            <Button
              onClick={testBeep}
              variant="outline"
              size="sm"
              className="text-sm"
            >
              <Volume2 className="h-4 w-4 mr-2" />
              Test Beep
            </Button>
          </div>
        )}

        {/* Control Button */}
        <Button
          onClick={isRunning ? stopTimer : startTimer}
          className="w-full"
          size="lg"
        >
          {isRunning ? (
            <>
              <Pause className="h-5 w-5 mr-2" />
              Stop Timer
            </>
          ) : (
            <>
              <Play className="h-5 w-5 mr-2" />
              Start Timer
            </>
          )}
        </Button>

        {/* Status */}
        <div className="text-center">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
            isRunning 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
              : 'bg-muted text-muted-foreground'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              isRunning ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground'
            }`} />
            {isRunning ? 'Timer Active' : 'Timer Stopped'}
          </div>
        </div>
      </div>
    </Card>
  );
}