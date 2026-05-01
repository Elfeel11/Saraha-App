export async function findone({
  model,
  filters = {},
  select = "",
  populate = false,
  populateFaild = "",
}) {
  let result;

  if (populate) {
    result = await model
      .findOne(filters)
      .select(select)
      .populate(populateFaild);
  } else {
    result = await model.findOne(filters).select(select);
  }
  return result;
}

export async function create({ model, insertdata, options = {} }) {
  const [result] = await model.create([insertdata], options);
  return result;
}

export async function findById({
  model,
  id,
  select = "",
  populate = false,
  populateFaild = "",
}) {
  let result;

  if (populate) {
    result = await model.findById(id).select(select).populate(populateFaild);
  } else {
    result = await model.findById(id).select(select);
  }
  return result;
}
