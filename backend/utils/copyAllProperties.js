module.exports = (originalObj) => {
  const newObj = Object.create(
    Object.getPrototypeOf(originalObj),
    Object.getOwnPropertyDescriptors(originalObj),
  );

  return newObj;
};
