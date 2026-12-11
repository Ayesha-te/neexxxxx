export interface LevelBenefit {
  level: number;
  name: string;
  riseCoinsRequired: number;
  directBonus: number;
  indirectBonus: number;
  teamBonus: number;
}

export interface MilestoneReward {
  level: number;
  amount: number;
}

export type MilestoneStatus = "earned" | "current" | "locked";

export const levelBenefits: LevelBenefit[] = [
  { level: 1, name: "Starter", riseCoinsRequired: 300, directBonus: 70, indirectBonus: 2, teamBonus: 0 },
  { level: 2, name: "Bronze", riseCoinsRequired: 600, directBonus: 70, indirectBonus: 2, teamBonus: 0 },
  { level: 3, name: "Silver", riseCoinsRequired: 1000, directBonus: 70, indirectBonus: 2, teamBonus: 1 },
  { level: 4, name: "Gold", riseCoinsRequired: 1300, directBonus: 70, indirectBonus: 2, teamBonus: 1 },
  { level: 5, name: "Platinum", riseCoinsRequired: 1600, directBonus: 70, indirectBonus: 2, teamBonus: 1 },
  { level: 6, name: "Diamond", riseCoinsRequired: 2000, directBonus: 70, indirectBonus: 2, teamBonus: 1 },
  { level: 7, name: "Elite", riseCoinsRequired: 4000, directBonus: 70, indirectBonus: 2, teamBonus: 1 },
  { level: 8, name: "Royal", riseCoinsRequired: 8000, directBonus: 71, indirectBonus: 2, teamBonus: 1 },
  { level: 9, name: "Master", riseCoinsRequired: 15000, directBonus: 72, indirectBonus: 2, teamBonus: 1 },
  { level: 10, name: "Superior", riseCoinsRequired: 25000, directBonus: 73, indirectBonus: 2, teamBonus: 1 },
  { level: 11, name: "Champion", riseCoinsRequired: 50000, directBonus: 74, indirectBonus: 2, teamBonus: 1 },
  { level: 12, name: "Ultimate", riseCoinsRequired: 100000, directBonus: 75, indirectBonus: 2, teamBonus: 1 },
];

export const milestoneRewards: MilestoneReward[] = [
  { level: 1, amount: 1000 }, { level: 2, amount: 1500 }, { level: 3, amount: 2000 },
  { level: 4, amount: 2500 }, { level: 5, amount: 3500 }, { level: 6, amount: 5000 },
  { level: 7, amount: 7000 }, { level: 8, amount: 10000 }, { level: 9, amount: 12000 },
  { level: 10, amount: 18000 }, { level: 11, amount: 23000 }, { level: 12, amount: 30000 },
];

export const totalMilestoneRewards = milestoneRewards.reduce(
  (total, reward) => total + reward.amount,
  0,
);

export function getLevelBenefit(level: number) {
  return (
    levelBenefits.find((entry) => entry.level === level) ?? levelBenefits[levelBenefits.length - 1]
  );
}

export function getMilestoneReward(level: number) {
  return milestoneRewards.find((entry) => entry.level === level) ?? null;
}

export function getMilestoneStatus(currentLevel: number, rewardLevel: number): MilestoneStatus {
  if (currentLevel > rewardLevel) {
    return "earned";
  }

  if (currentLevel === rewardLevel) {
    return "current";
  }

  return "locked";
}
