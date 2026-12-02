/**
 * Topic-wise study materials.
 * Keys are topic IDs from the aptitude API. Paths are relative to aptitude.html.
 * Add an entry only when its PDF is in place and cleared for publishing.
 */
const QUANT_PATH = 'materials/quantitative/';
const LOGICAL_PATH = 'materials/logical/';

const MATERIAL = {
    // Quantitative
    timeDistanceSpeed: { title: 'Time, Distance & Speed', file: QUANT_PATH + 'time-distance-speed.pdf' },
    races: { title: 'Races', file: QUANT_PATH + 'races.pdf' },
    numbersHcfLcm: { title: 'Numbers, HCF & LCM (answer key incomplete)', file: QUANT_PATH + 'numbers-hcf-lcm.pdf' },
    timeAndWork: { title: 'Time and Work', file: QUANT_PATH + 'time-and-work.pdf' },
    trains: { title: 'Problems on Trains (answer key incomplete)', file: QUANT_PATH + 'problems-on-trains.pdf' },
    boats: { title: 'Boats and Streams', file: QUANT_PATH + 'boats-and-streams.pdf' },
    permutations: { title: 'Permutations, Combinations and Probability', file: QUANT_PATH + 'permutations-probability.pdf' },
    geometry: { title: 'Geometry & Mensuration', file: QUANT_PATH + 'geometry-mensuration.pdf' },
    mixtures: { title: 'Mixtures and Alligations', file: QUANT_PATH + 'mixtures-and-alligations.pdf' },
    equations: { title: 'Equations & Ratios (no answer key)', file: QUANT_PATH + 'equations-and-ratios.pdf' },
    profitLoss: { title: 'Profit, Loss and Discount', file: QUANT_PATH + 'profit-loss-discount.pdf' },
    interest: { title: 'Simple & Compound Interest', file: QUANT_PATH + 'simple-compound-interest.pdf' },
    averages: { title: 'Averages', file: QUANT_PATH + 'averages.pdf' },
    partnership: { title: 'Partnership (no answer key)', file: QUANT_PATH + 'partnership.pdf' },
    percentages: { title: 'Percentages', file: QUANT_PATH + 'Percentages.pdf' },
    progressions: { title: 'Progressions', file: LOGICAL_PATH + 'number-series.pdf' },

    // Logical
    clocks: { title: 'Clocks', file: LOGICAL_PATH + 'clocks.pdf' },
    calendars: { title: 'Calendars', file: LOGICAL_PATH + 'calendars.pdf' },
    bloodRelations: { title: 'Blood Relations', file: LOGICAL_PATH + 'blood-relations.pdf' },
    coding: { title: 'Coding and Decoding', file: LOGICAL_PATH + 'coding-decoding.pdf' },
    analytical: { title: 'Analytical Reasoning', file: LOGICAL_PATH + 'analytical-reasoning.pdf' },
    letterSeries: { title: 'Letter Series', file: LOGICAL_PATH + 'letter-series.pdf' },
    numberSeries: { title: 'Number Series', file: LOGICAL_PATH + 'number-series.pdf' },
    syllogisms: { title: 'Syllogisms', file: LOGICAL_PATH + 'syllogisms.pdf' },
    cubes: { title: 'Cubes', file: LOGICAL_PATH + 'cubes.pdf' },
    directions: { title: 'Directions', file: LOGICAL_PATH + 'directions.pdf' }

};

const STUDY_MATERIALS = {
    'speed-time-and-distance': [MATERIAL.timeDistanceSpeed, MATERIAL.races],
    'number-system': [MATERIAL.numbersHcfLcm],
    'hcf-and-lcm': [MATERIAL.numbersHcfLcm],
    'time-and-work': [MATERIAL.timeAndWork],
    'pipes-and-cisterns': [MATERIAL.timeAndWork],
    'trains-boats-streams': [MATERIAL.trains, MATERIAL.boats],
    'permutation-and-combinations': [MATERIAL.permutations],
    'probability': [MATERIAL.permutations],
    'geometry': [MATERIAL.geometry],
    'mensuration': [MATERIAL.geometry],
    'mixtures-and-alligations': [MATERIAL.mixtures],
    'algebra': [MATERIAL.equations],
    'ratio-and-proportion': [MATERIAL.equations],
    'ages': [MATERIAL.equations],
    'profit-and-loss': [MATERIAL.profitLoss],
    'simple-interest': [MATERIAL.interest],
    'compound-interest': [MATERIAL.interest],
    'averages': [MATERIAL.averages],
    'partnership': [MATERIAL.partnership],
    'percentage': [MATERIAL.percentages],
    'progressions': [MATERIAL.progressions],

    // Logical
    'clocks': [MATERIAL.clocks],
    'calendar': [MATERIAL.calendars],
    'blood-relation': [MATERIAL.bloodRelations],
    'coding-decoding': [MATERIAL.coding],
    'puzzles': [MATERIAL.analytical],
    'seating-arrangement': [MATERIAL.analytical],
    'series-completion': [MATERIAL.letterSeries, MATERIAL.numberSeries],
    'syllogism': [MATERIAL.syllogisms],
    'cube-and-cuboid': [MATERIAL.cubes],
    'direction-sense': [MATERIAL.directions]
};

window.STUDY_MATERIALS = STUDY_MATERIALS;

