const { v4: uuidv4 } = require('uuid');

const jobs = new Map();

const STAGES = [
  'preprocessing',
  'segmentation',
  'building_detection',
  'road_detection',
  'parcel_extraction',
  'gis_processing',
  'confidence_analysis',
];

function startAnalysis(req, res) {
  const { projectId } = req.body;
  const jobId = `job-${uuidv4().substring(0, 8)}`;

  const jobData = {
    jobId,
    projectId: projectId || 'demo-project-001',
    status: 'processing',
    currentStageIndex: 0,
    currentStage: STAGES[0],
    progress: 14,
    startTime: new Date().toISOString(),
    results: null,
  };

  jobs.set(jobId, jobData);

  // Simulate progress across stages
  let stage = 0;
  const interval = setInterval(() => {
    stage++;
    if (stage < STAGES.length) {
      jobData.currentStageIndex = stage;
      jobData.currentStage = STAGES[stage];
      jobData.progress = Math.round(((stage + 1) / STAGES.length) * 100);
    } else {
      clearInterval(interval);
      jobData.status = 'completed';
      jobData.progress = 100;
      jobData.completedTime = new Date().toISOString();
      jobData.results = {
        parcelsDetected: 30,
        buildingsDetected: 15,
        roadsDetected: 6,
        avgConfidence: 82.4,
        processingTimeSec: 11.8,
        mode: 'Simulated AI Model',
      };
    }
  }, 1500);

  res.status(202).json({
    success: true,
    message: 'AI Analysis job queued',
    jobId,
  });
}

function getAnalysisStatus(req, res) {
  const { jobId } = req.params;
  const job = jobs.get(jobId);

  if (!job) {
    // Return a default completed mock job for instant inspection if needed
    return res.json({
      success: true,
      jobId,
      status: 'completed',
      progress: 100,
      results: {
        parcelsDetected: 30,
        buildingsDetected: 15,
        roadsDetected: 6,
        avgConfidence: 82.4,
      },
    });
  }

  res.json({ success: true, ...job });
}

module.exports = {
  startAnalysis,
  getAnalysisStatus,
};
