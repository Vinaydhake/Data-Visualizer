// ============================================================
// Pure AI/ML algorithms — no external dependencies
// All run entirely in the browser / Node runtime
// ============================================================

// ---- LINEAR REGRESSION ----------------------------------------

export interface RegressionResult {
  slope: number;
  intercept: number;
  rSquared: number;
  predict: (x: number) => number;
}

/**
 * Ordinary Least Squares (OLS) simple linear regression.
 * Given paired (x, y) observations, fits y = slope * x + intercept.
 * Returns the model and an R² goodness-of-fit score (0–1).
 */
export function linearRegression(
  points: { x: number; y: number }[]
): RegressionResult {
  const n = points.length;
  if (n < 2) throw new Error("Linear regression requires at least 2 points");

  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0);
  const sumX2 = points.reduce((s, p) => s + p.x * p.x, 0);

  const meanX = sumX / n;
  const meanY = sumY / n;

  const slope = (sumXY - n * meanX * meanY) / (sumX2 - n * meanX * meanX);
  const intercept = meanY - slope * meanX;

  // R² = 1 - SS_res / SS_tot
  const ssTot = points.reduce((s, p) => s + Math.pow(p.y - meanY, 2), 0);
  const ssRes = points.reduce((s, p) => {
    const predicted = slope * p.x + intercept;
    return s + Math.pow(p.y - predicted, 2);
  }, 0);
  const rSquared = ssTot === 0 ? 1 : Math.max(0, 1 - ssRes / ssTot);

  const predict = (x: number) => slope * x + intercept;

  return { slope, intercept, rSquared, predict };
}

export interface ForecastPoint {
  year: number;
  emissions: number | null;  // null for historical (to separate series in chart)
  forecast: number | null;
  upper: number | null; // 95% confidence upper bound
  lower: number | null; // 95% confidence lower bound
}

/**
 * Takes an array of { year, emissions } historical points and
 * returns a combined array suitable for Recharts:
 * — historical points with emissions filled, forecast null
 * — forecast points (yearsAhead) with forecast filled, emissions null
 * Also includes a simple ±1σ confidence band on the forecast.
 */
export function forecastEmissions(
  historicalData: { year: number; emissions: number }[],
  yearsAhead = 7
): { forecastPoints: ForecastPoint[]; model: RegressionResult; trend: "increasing" | "decreasing" | "stable" } {
  const sorted = [...historicalData].sort((a, b) => a.year - b.year);
  const points = sorted.map((d) => ({ x: d.year, y: d.emissions }));
  const model = linearRegression(points);

  // Compute residual std deviation for confidence band
  const residuals = sorted.map((d) => d.emissions - model.predict(d.year));
  const variance = residuals.reduce((s, r) => s + r * r, 0) / residuals.length;
  const sigma = Math.sqrt(variance);

  // Build historical series
  const result: ForecastPoint[] = sorted.map((d) => ({
    year: d.year,
    emissions: d.emissions,
    forecast: null,
    upper: null,
    lower: null,
  }));

  // Overlap the last historical year so the line connects
  const lastYear = sorted[sorted.length - 1].year;
  result[result.length - 1].forecast = model.predict(lastYear);

  // Forecast years
  for (let i = 1; i <= yearsAhead; i++) {
    const year = lastYear + i;
    const fv = Math.max(0, model.predict(year));
    result.push({
      year,
      emissions: null,
      forecast: parseFloat(fv.toFixed(1)),
      upper: parseFloat((fv + 1.5 * sigma).toFixed(1)),
      lower: parseFloat(Math.max(0, fv - 1.5 * sigma).toFixed(1)),
    });
  }

  const trend =
    Math.abs(model.slope) < 5 ? "stable" : model.slope > 0 ? "increasing" : "decreasing";

  return { forecastPoints: result, model, trend };
}

// ---- K-MEANS CLUSTERING ----------------------------------------

export interface ClusterPoint {
  id: string;
  features: number[]; // normalised feature vector
}

export interface ClusterResult {
  id: string;
  clusterId: number;
}

/**
 * K-Means clustering (Lloyd's algorithm).
 * @param points  Array of { id, features } — feature vectors must all be the same length.
 * @param k       Number of clusters (default 4).
 * @param maxIter Maximum iterations before forced stop (default 100).
 */
export function kMeans(
  points: ClusterPoint[],
  k = 4,
  maxIter = 100
): ClusterResult[] {
  if (points.length < k) k = points.length;
  const dims = points[0].features.length;

  // Normalise features to [0, 1] per dimension
  const mins = Array(dims).fill(Infinity);
  const maxs = Array(dims).fill(-Infinity);
  points.forEach((p) => {
    p.features.forEach((v, d) => {
      if (v < mins[d]) mins[d] = v;
      if (v > maxs[d]) maxs[d] = v;
    });
  });
  const normalised = points.map((p) => ({
    id: p.id,
    features: p.features.map((v, d) =>
      maxs[d] === mins[d] ? 0 : (v - mins[d]) / (maxs[d] - mins[d])
    ),
  }));

  // Initialise centroids using k-means++ style (spread-out seeds)
  const centroids: number[][] = [];
  // Pick first centroid randomly from the data
  centroids.push([...normalised[Math.floor(normalised.length / 2)].features]);
  for (let c = 1; c < k; c++) {
    // Pick the point farthest from all existing centroids
    let maxDist = -1;
    let best = normalised[0].features;
    normalised.forEach((p) => {
      const minDistToExisting = centroids.reduce((minD, cen) => {
        const d = euclidean(p.features, cen);
        return d < minD ? d : minD;
      }, Infinity);
      if (minDistToExisting > maxDist) {
        maxDist = minDistToExisting;
        best = p.features;
      }
    });
    centroids.push([...best]);
  }

  let assignments = new Array(normalised.length).fill(0);

  for (let iter = 0; iter < maxIter; iter++) {
    // Assignment step
    const newAssignments = normalised.map((p) => {
      let minD = Infinity;
      let bestC = 0;
      centroids.forEach((cen, ci) => {
        const d = euclidean(p.features, cen);
        if (d < minD) { minD = d; bestC = ci; }
      });
      return bestC;
    });

    // Check convergence
    if (newAssignments.every((a, i) => a === assignments[i])) break;
    assignments = newAssignments;

    // Update step — recompute centroids
    for (let c = 0; c < k; c++) {
      const members = normalised.filter((_, i) => assignments[i] === c);
      if (members.length === 0) continue;
      for (let d = 0; d < dims; d++) {
        centroids[c][d] = members.reduce((s, p) => s + p.features[d], 0) / members.length;
      }
    }
  }

  return normalised.map((p, i) => ({ id: p.id, clusterId: assignments[i] }));
}

function euclidean(a: number[], b: number[]): number {
  return Math.sqrt(a.reduce((s, v, i) => s + Math.pow(v - b[i], 2), 0));
}

// ---- COUNTRY CLUSTERING ----------------------------------------

export interface CountryCluster {
  countryCode: string;
  name: string;
  clusterId: number;
  clusterLabel: string;
  clusterColor: string;
}

const CLUSTER_LABELS: Record<number, { label: string; color: string; description: string }> = {
  0: { label: "Industrial Giants",   color: "#EF4444", description: "Very high total & industrial emissions" },
  1: { label: "High Emitters",       color: "#F97316", description: "Above-average emissions, mixed economy" },
  2: { label: "Mid-Range Emitters",  color: "#EAB308", description: "Moderate total & per-capita emissions" },
  3: { label: "Low Impact Nations",  color: "#22C55E", description: "Below-average total or per-capita emissions" },
};

export interface CountryFeatureInput {
  countryCode: string;
  name: string;
  totalEmissions: number;
  emissionsPerCapita: number;
  population: number;
  gdp: number;
}

/**
 * Clusters countries using K-Means on 4 features:
 * [totalEmissions, emissionsPerCapita, population, gdp]
 * Assigns human-readable cluster labels.
 */
export function clusterCountries(countries: CountryFeatureInput[]): CountryCluster[] {
  const points: ClusterPoint[] = countries.map((c) => ({
    id: c.countryCode,
    features: [c.totalEmissions, c.emissionsPerCapita, c.population, c.gdp],
  }));

  const results = kMeans(points, 4, 150);

  // Re-label clusters so that highest-emission cluster = 0 (Industrial Giants)
  // by computing mean totalEmissions per cluster
  const clusterTotals: Record<number, number[]> = {};
  results.forEach((r) => {
    const country = countries.find((c) => c.countryCode === r.id)!;
    if (!clusterTotals[r.clusterId]) clusterTotals[r.clusterId] = [];
    clusterTotals[r.clusterId].push(country.totalEmissions);
  });
  const clusterMeans = Object.fromEntries(
    Object.entries(clusterTotals).map(([k, vals]) => [
      k,
      vals.reduce((s, v) => s + v, 0) / vals.length,
    ])
  );
  // Sort cluster IDs by mean emission descending → remap to 0,1,2,3
  const sortedClusterIds = Object.entries(clusterMeans)
    .sort(([, a], [, b]) => b - a)
    .map(([id]) => Number(id));
  const remapId: Record<number, number> = {};
  sortedClusterIds.forEach((oldId, newId) => {
    remapId[oldId] = newId;
  });

  return results.map((r) => {
    const country = countries.find((c) => c.countryCode === r.id)!;
    const mappedCluster = remapId[r.clusterId] ?? r.clusterId;
    const meta = CLUSTER_LABELS[Math.min(mappedCluster, 3)];
    return {
      countryCode: r.id,
      name: country.name,
      clusterId: mappedCluster,
      clusterLabel: meta.label,
      clusterColor: meta.color,
    };
  });
}

export { CLUSTER_LABELS };
