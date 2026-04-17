export const fetchStudentData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        attendance: '85%',
        assignments: 7,
      });
    }, 1000);
  });
};