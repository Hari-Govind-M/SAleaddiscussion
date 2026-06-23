/* Editable source data for the Infra & Core Asia FY26 SA Lead briefing. */
const reportData = {
  metadata: {
    title: 'Infra & Core Asia FY26 Performance & Opportunity Report',
    subtitle: 'SA Lead briefing | Internal working draft | Based on provided FY26 metric screenshots',
    fiscalPeriod: 'FY26 so far, July to June view',
    dataNote: 'For Americas, the dashboard cards show 622 created and 383 resolved, while the KPI table monthly totals show 624 created and 387 resolved. This report uses the table totals because the monthly values add up to those totals.'
  },
  regions: {
    Asia: { cpe: 4.93, cpeResponse: 5.9, created: 755, resolved: 539, sell: 73, createdPerPtc: 15.91, dfmCopilot: 98.7, minutesResolved: 321, cancelled: 27.7, minutesCancelled: 88, otherLabor: 3, partnerTime: 44, ptcs: 4, copilotAdoption: 100, daysToClose: 21, uniquePartners: 338, repeatPartners: 96, repeatUsage: 28, pcs: 37 },
    Americas: { cpe: 4.83, cpeResponse: 8.5, created: 624, resolved: 387, sell: 40, createdPerPtc: 13.28, dfmCopilot: 100, minutesResolved: 438, cancelled: 36.1, minutesCancelled: 83, otherLabor: 5, partnerTime: 39, ptcs: 4, copilotAdoption: 100, daysToClose: 24, uniquePartners: 463, repeatPartners: 103, repeatUsage: 22, pcs: 26 },
    EMEA: { cpe: 4.77, cpeResponse: 10.5, created: 648, resolved: 429, sell: 67, createdPerPtc: 7.78, dfmCopilot: 96.3, minutesResolved: 391, cancelled: 35.7, minutesCancelled: 62, otherLabor: 8, partnerTime: 23, ptcs: 7, copilotAdoption: 100, daysToClose: 28, uniquePartners: 445, repeatPartners: 105, repeatUsage: 24, pcs: 31 }
  },
  regionalMetricConfig: [
    { key: 'cpe', label: 'CPE overall satisfaction', suffix: '', better: 'high', decimals: 2, group: 'Quality' },
    { key: 'cpeResponse', label: 'CPE response rate', suffix: '%', better: 'high', decimals: 1, group: 'Quality' },
    { key: 'created', label: 'Created cases', suffix: '', better: 'high', decimals: 0, group: 'Volume' },
    { key: 'resolved', label: 'Resolved cases', suffix: '', better: 'high', decimals: 0, group: 'Volume' },
    { key: 'sell', label: 'Sell %', suffix: '%', better: 'high', decimals: 0, group: 'Business impact' },
    { key: 'createdPerPtc', label: 'Created cases per PTC', suffix: '', better: 'high', decimals: 2, group: 'Capacity' },
    { key: 'dfmCopilot', label: 'Resolved with DfM Copilot', suffix: '%', better: 'high', decimals: 1, group: 'AI hygiene' },
    { key: 'minutesResolved', label: 'Minutes per resolved case', suffix: ' min', better: 'low', decimals: 0, group: 'Efficiency' },
    { key: 'cancelled', label: 'Cancelled cases', suffix: '%', better: 'low', decimals: 1, group: 'Efficiency' },
    { key: 'partnerTime', label: 'Partner time', suffix: '%', better: 'high', decimals: 0, group: 'Partner focus' },
    { key: 'daysToClose', label: 'Days to close', suffix: ' days', better: 'low', decimals: 0, group: 'Efficiency' },
    { key: 'uniquePartners', label: 'Unique partners', suffix: '', better: 'high', decimals: 0, group: 'Reach' },
    { key: 'repeatPartners', label: 'Repeat usage partners', suffix: '', better: 'high', decimals: 0, group: 'Depth' },
    { key: 'repeatUsage', label: 'Repeat usage partners %', suffix: '%', better: 'high', decimals: 0, group: 'Depth' },
    { key: 'pcs', label: 'PCS score', suffix: '%', better: 'high', decimals: 0, group: 'Business impact' }
  ],
  monthlyAsia: {
    months: ['Jul FY26', 'Aug FY26', 'Sep FY26', 'Oct FY26', 'Nov FY26', 'Dec FY26', 'Jan FY26', 'Feb FY26', 'Mar FY26', 'Apr FY26', 'May FY26', 'Jun FY26'],
    cpe: [5.00, 5.00, 5.00, 5.00, 5.00, 4.80, 5.00, 4.92, 4.92, 5.00, 4.56, 5.00],
    cpeResponse: [4.8, 13.2, 6.5, 2.8, 2.0, 6.4, 3.2, 4.3, 6.2, 1.9, 7.7, 14.7],
    created: [62, 63, 46, 60, 119, 47, 63, 77, 85, 56, 48, 29],
    sell: [89, 84, 80, 82, 31, 85, 89, 74, 68, 73, 83, 93],
    createdPerPtc: [15.50, 15.75, 11.50, 15.00, 29.75, 11.75, 21.00, 25.67, 28.33, 18.67, 16.00, 12.51],
    resolved: [42, 38, 46, 36, 49, 47, 31, 47, 65, 52, 52, 34],
    dfmCopilot: [92.9, 94.7, 95.7, 100, 100, 100, 100, 100, 100, 100, 100, 100],
    minutesResolved: [305, 298, 358, 319, 302, 286, 366, 353, 355, 327, 303, 267],
    cancelled: [30.0, 25.5, 20.7, 23.4, 61.7, 16.1, 31.1, 17.5, 19.8, 16.1, 14.8, 15.0],
    partnerTime: [33, 44, 34, 32, 48, 33, 50, 65, 68, 56, 43, 42],
    ptcs: [4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3],
    daysToClose: [17, 15, 18, 17, 22, 17, 22, 21, 21, 24, 29, 27],
    uniquePartners: [48, 45, 35, 47, 94, 33, 43, 55, 62, 38, 38, 23],
    repeatPartners: [25, 19, 14, 18, 22, 15, 19, 29, 22, 24, 14, 3],
    repeatUsage: [52, 42, 40, 38, 23, 45, 44, 53, 35, 63, 37, 13],
    pcs: [54, 36, 13, 20, 30, 60, 38, 20, 42, 80, 47, 8]
  },
  solutionPlays: {
    plays: ['Business Applications', 'Commercial Marketplace', 'CSP', 'Data and AI', 'Digital and Application Innovation', 'Infrastructure', 'Modern Work', 'Security'],
    areas: {
      India: { 'Business Applications': 322, 'Commercial Marketplace': 105, CSP: 48, 'Data and AI': 243, 'Digital and Application Innovation': 281, Infrastructure: 229, 'Modern Work': 231, Security: 221, total: 1680 },
      'Greater China': { 'Business Applications': 93, 'Commercial Marketplace': 8, CSP: 13, 'Data and AI': 90, 'Digital and Application Innovation': 152, Infrastructure: 126, 'Modern Work': 338, Security: 291, total: 1111 },
      ASEAN: { 'Business Applications': 137, 'Commercial Marketplace': 24, CSP: 22, 'Data and AI': 123, 'Digital and Application Innovation': 86, Infrastructure: 113, 'Modern Work': 133, Security: 138, total: 776 },
      ANZ: { 'Business Applications': 57, 'Commercial Marketplace': 95, CSP: 43, 'Data and AI': 65, 'Digital and Application Innovation': 173, Infrastructure: 51, 'Modern Work': 45, Security: 74, total: 603 },
      Japan: { 'Business Applications': 59, 'Commercial Marketplace': 23, CSP: 101, 'Data and AI': 37, 'Digital and Application Innovation': 94, Infrastructure: 93, 'Modern Work': 104, Security: 47, total: 558 },
      Korea: { 'Business Applications': 35, 'Commercial Marketplace': 6, CSP: 20, 'Data and AI': 59, 'Digital and Application Innovation': 33, Infrastructure: 50, 'Modern Work': 211, Security: 52, total: 466 }
    }
  },
  partnerReach: {
    total: { solutionsPartner: 1647, solutionsPartnerReached: 522, solutionsPartnerReachedPct: 31.69, expanded: 1954, expandedReached: 118, expandedReachedPct: 6.04, mapsCore: 5031, mapsCoreReached: 121, mapsCoreReachedPct: 2.41, totalPartners: 8632, totalReached: 761, totalReachedPct: 8.82 },
    areas: {
      India: { solutionsPartner: 469, solutionsPartnerReached: 166, solutionsPartnerReachedPct: 35.39, expanded: 323, expandedReached: 26, expandedReachedPct: 8.05, mapsCore: 534, mapsCoreReached: 31, mapsCoreReachedPct: 5.81, totalPartners: 1326, totalReached: 223, totalReachedPct: 16.82 },
      ASEAN: { solutionsPartner: 267, solutionsPartnerReached: 98, solutionsPartnerReachedPct: 36.70, expanded: 262, expandedReached: 20, expandedReachedPct: 7.63, mapsCore: 590, mapsCoreReached: 15, mapsCoreReachedPct: 2.54, totalPartners: 1119, totalReached: 133, totalReachedPct: 11.89 },
      Korea: { solutionsPartner: 57, solutionsPartnerReached: 19, solutionsPartnerReachedPct: 33.33, expanded: 97, expandedReached: 7, expandedReachedPct: 7.22, mapsCore: 210, mapsCoreReached: 5, mapsCoreReachedPct: 2.38, totalPartners: 364, totalReached: 31, totalReachedPct: 8.52 },
      'Greater China': { solutionsPartner: 188, solutionsPartnerReached: 80, solutionsPartnerReachedPct: 42.55, expanded: 155, expandedReached: 11, expandedReachedPct: 7.10, mapsCore: 429, mapsCoreReached: 12, mapsCoreReachedPct: 2.80, totalPartners: 772, totalReached: 103, totalReachedPct: 13.34 },
      Japan: { solutionsPartner: 175, solutionsPartnerReached: 62, solutionsPartnerReachedPct: 35.43, expanded: 389, expandedReached: 21, expandedReachedPct: 5.40, mapsCore: 1148, mapsCoreReached: 19, mapsCoreReachedPct: 1.66, totalPartners: 1712, totalReached: 102, totalReachedPct: 5.96 },
      ANZ: { solutionsPartner: 491, solutionsPartnerReached: 100, solutionsPartnerReachedPct: 20.37, expanded: 728, expandedReached: 33, expandedReachedPct: 4.53, mapsCore: 2120, mapsCoreReached: 39, mapsCoreReachedPct: 1.84, totalPartners: 3339, totalReached: 172, totalReachedPct: 5.15 }
    }
  }
};
