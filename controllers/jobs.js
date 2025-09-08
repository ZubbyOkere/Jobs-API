const { StatusCodes } = require("http-status-codes");
const Job = require("../models/Job");
const NotFoundError = require("../errors/not-found");
const { BadRequestError } = require("../errors");

const createJob = async (req, res) => {
  req.body.createdBy = req.user.userId;
  const job = await Job.create(req.body);

  res.status(StatusCodes.CREATED).json({ job });
};
const getAllJobs = async (req, res) => {
  const jobs = await Job.find({ createdBy: req.user.userId }).sort("createdBy");
  res.status(StatusCodes.OK).json({ jobs, count: jobs.length });
};
const getJob = async (req, res) => {
  const {
    user: { userId },
    params: { id: jobsId },
  } = req;
  const jobs = await Job.findOne({ _id: jobsId, createdBy: userId });
  if (!jobs) {
    throw new NotFoundError(`Couldn't find job for id ${jobsId}`);
  }
  res.status(StatusCodes.OK).json({ jobs });
};
const updateJob = async (req, res) => {
  const {
    body: { position, company },
    user: { userId },
    params: { id: jobsId },
  } = req;
  if (position === "" || company === "") {
    throw new BadRequestError("Company or position fields cannot be empty");
  }
  const jobs = await Job.findOneAndUpdate(
    { _id: jobsId, createdBy: userId },
    req.body,
    { new: true, runValidators: true }
  );
  if (!jobs) {
    throw new NotFoundError(`No jobs with id ${jobsId}`);
  }
  res.status(StatusCodes.OK).json({ jobs });
};
const deleteJob = async (req, res) => {
  const {
    user: { userId },
    params: { id: jobsId },
  } = req;
  const jobs = await Job.findOneAndDelete({
    _id: jobsId,
    createdBy: userId,
  });
  if (!jobs) {
    throw new NotFoundError(`No jobs with id ${jobsId}`);
  }
  res.status(StatusCodes.OK).send();
};

module.exports = {
  createJob,
  getAllJobs,
  getJob,
  updateJob,
  deleteJob,
};
