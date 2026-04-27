exports.getActiveContent = (contents) => {
  if (contents.length === 0) return null;

  const totalDuration = contents.reduce(
    (sum, item) => sum + item.duration,
    0
  );

  const now = Date.now() / 1000; // seconds

  const timeSlot = now % (totalDuration * 60); // convert minutes → seconds

  let cumulative = 0;

  for (let item of contents) {
    cumulative += item.duration * 60;

    if (timeSlot < cumulative) {
      return item;
    }
  }

  return null;
};