import { Component } from '@angular/core';
import { OnboardingPage } from '../../ui/onboarding-page/onboarding-page';

/** Daily goal picked on Daily goal, in minutes. */
const DAILY_MINUTES = 10;

/** What the daily goal adds up to over a period. */
interface Total {
  readonly period: string;
  readonly time: string;
}

const TOTALS: readonly Total[] = [
  { period: 'In a week', time: '1 h 10 min' },
  { period: 'In a month', time: '5 h' },
  { period: 'In a year', time: '60 h 50 min' },
];

/**
 * Goal motivation screen: an onboarding screen, shown after Reminder.
 * Shows what the daily goal picked on Daily goal adds up to over a week, a month and a year.
 */
@Component({
  imports: [OnboardingPage],
  selector: 'app-goal-motivation',
  host: { class: 'block h-full' },
  templateUrl: './goal-motivation.html',
})
export class GoalMotivation {
  protected readonly dailyMinutes = DAILY_MINUTES;
  protected readonly totals = TOTALS;
}
