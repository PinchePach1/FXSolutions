const mongoose = require("mongoose");
const config = require("../config");

const dbconf = {
  uri: process.env.MONGO_URI || config.mongo.uri,
};

mongoose
  .connect(dbconf.uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected!"))
  .catch((err) => {
    console.error("[db err]", err);
    setTimeout(() => mongoose.connect(dbconf.uri), 2000);
  });
  
async function list(Model) {
  try {
    return await Model.find();
  } catch (err) {
    throw err;
  }
}

async function get(Model, id) {
  try {
    return await Model.findById(id);
  } catch (err) {
    throw err;
  }
}

async function insert(Model, data) {
  try {
    const doc = new Model(data);
    return await doc.save();
  } catch (err) {
    throw err;
  }
}

async function update(Model, data) {
  try {
    return await Model.findByIdAndUpdate(data._id, data, { new: true });
  } catch (err) {
    throw err;
  }
}

async function upsert(Model, data) {
  if (data._id) {
    return update(Model, data);
  } else {
    return insert(Model, data);
  }
}

async function query(Model, filter) {
  try {
    return await Model.findOne(filter);
  } catch (err) {
    throw err;
  }
}

module.exports = {
  list,
  get,
  upsert,
  query,
};
