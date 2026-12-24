// The matchup. Change lineups and scoring here.
export const SEASON = 2026, WEEK = 16;

// [slot, name, ESPN player id, ESPN team id]. A defense's id is -16000 minus its team id.
export const TEAMS = [
  { name: 'Certified Cheeks', lineup: [
    ['QB', 'Brock Purdy', 4361741, 25], ['RB', 'Hunter Luepke', 4383396, 6], ['RB', 'Andrew Beck', 3125107, 20],
    ['WR', 'Jack Bech', 4603186, 13], ['WR', 'Max Hurleman', 4694237, 23], ['TE', 'George Kittle', 3040151, 25],
    ['FLEX', 'Hunter Henry', 3046439, 17], ['FLEX', 'Colby Parkinson', 4242557, 14],
    ['DEF', 'Buccaneers', -16027, 27], ['K', 'Jason Myers', 2473037, 26]] },
  { name: 'Laddy Luck', lineup: [
    ['QB', 'Justin Herbert', 4038941, 24], ['RB', 'Cam Skattebo', 4696981, 19], ['RB', 'Kyle Juszczyk', 16002, 25],
    ['WR', 'Cooper Kupp', 2977187, 26], ['WR', 'Ladd McConkey', 4612826, 24], ['TE', 'Brock Bowers', 4432665, 13],
    ['FLEX', 'T.J. Hockenson', 4036133, 16], ['FLEX', 'Michael Mayer', 4429086, 13],
    ['DEF', 'Browns', -16005, 5], ['K', 'Evan McPherson', 4360234, 4]] },
];

// League 95706 rules as Nick sent them on 2026-12-24.
// [ESPN stat id, points for a player, points for a defense]
export const SCORING = [
  [3, 0.04, 0.04], // Passing yard
  [4, 4, 4], // Passing TD
  [19, 2, 2], // Passing 2-pt
  [20, -2, -2], // Interception thrown
  [24, 0.1, 0.1], // Rushing yard
  [25, 6, 6], // Rushing TD
  [26, 2, 2], // Rushing 2-pt
  [42, 0.1, 0.1], // Receiving yard
  [43, 6, 6], // Receiving TD
  [44, 2, 2], // Receiving 2-pt
  [53, 1, 1], // Reception
  [63, 6, 6], // Fumble recovered for TD
  [72, -2, -2], // Fumble lost
  [77, 4, 4], // FG made 40-49
  [80, 3, 3], // FG made 0-39
  [85, -1, -1], // FG missed
  [86, 1, 1], // Extra point made
  [88, -1, -1], // Extra point missed
  [89, 0, 5], // 0 points allowed
  [90, 0, 4], // 1-6 points allowed
  [91, 0, 3], // 7-13 points allowed
  [92, 0, 1], // 14-17 points allowed
  [93, 6, 6], // Blocked kick TD
  [95, 0, 2], // Interception
  [96, 0, 2], // Fumble recovery
  [97, 0, 2], // Blocked kick
  [98, 0, 2], // Safety
  [99, 0, 1], // Sack
  [101, 6, 6], // Kickoff return TD
  [102, 6, 6], // Punt return TD
  [103, 6, 6], // Fumble return TD
  [104, 6, 6], // Interception return TD
  [123, 0, -1], // 28-34 points allowed
  [124, 0, -3], // 35-45 points allowed
  [125, 0, -5], // 46+ points allowed
  [128, 0, 5], // Under 100 yards allowed
  [129, 0, 3], // 100-199 yards allowed
  [130, 0, 2], // 200-299 yards allowed
  [132, 0, -1], // 350-399 yards allowed
  [133, 0, -3], // 400-449 yards allowed
  [134, 0, -5], // 450-499 yards allowed
  [135, 0, -6], // 500-549 yards allowed
  [136, 0, -7], // 550+ yards allowed
  [198, 5, 5], // FG made 50-59
  [201, 5, 5], // FG made 60+
  [206, 2, 2], // 2-pt return
  [209, 1, 1], // 1-pt safety
];
