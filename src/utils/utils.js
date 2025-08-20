// For aum files names
export const saveAumFileNames = (name, type, success) => {
  let fileNames = JSON.parse(localStorage.getItem("aumFileNames"));
  if (!fileNames) {
    fileNames = [];
    fileNames.push({ name, date: new Date(), type, success });
    localStorage.setItem("aumFileNames", JSON.stringify(fileNames));
    return;
  }
  fileNames.push({ name, date: new Date(), type, success });
  localStorage.setItem("aumFileNames", JSON.stringify(fileNames));
};

export const getAUMSavedFiles = () => {
  const fileNames = JSON.parse(localStorage.getItem("aumFileNames")) || [];
  const todayDate = new Date().toISOString().split("T")[0];
  return fileNames.filter((el) => el.date.startsWith(todayDate));
};

// For master files names
export const saveMasterFileNames = (name, type, success) => {
  let fileNames = JSON.parse(localStorage.getItem("masterFiles"));
  if (!fileNames) {
    fileNames = [];
    fileNames.push({ name, date: new Date(), type, success });
    localStorage.setItem("masterFiles", JSON.stringify(fileNames));
    return;
  }
  fileNames.push({ name, date: new Date(), type, success });
  localStorage.setItem("masterFiles", JSON.stringify(fileNames));
};

export const getMasterSavedFiles = () => {
  const fileNames = JSON.parse(localStorage.getItem("masterFiles")) || [];
  const todayDate = new Date().toISOString().split("T")[0];
  return fileNames.filter((el) => el.date.startsWith(todayDate));
};

// For Trans master files names
export const saveTransMasterFileNames = (name, type, success) => {
  let fileNames = JSON.parse(localStorage.getItem("transMasterFiles"));
  if (!fileNames) {
    fileNames = [];
    fileNames.push({ name, date: new Date(), type, success });
    localStorage.setItem("transMasterFiles", JSON.stringify(fileNames));
    return;
  }
  fileNames.push({ name, date: new Date(), type, success });
  localStorage.setItem("transMasterFiles", JSON.stringify(fileNames));
};

export const getTransMasterSavedFiles = () => {
  const fileNames = JSON.parse(localStorage.getItem("transMasterFiles")) || [];
  const todayDate = new Date().toISOString().split("T")[0];
  return fileNames.filter((el) => el.date.startsWith(todayDate));
};

export const dateWithTime = (timestamp) => {
  if (!timestamp) {
    return "NA";
  }
  const date = new Date(timestamp);
  // Add 5 hours and 30 minutes for IST
  date.setUTCHours(date.getUTCHours() + 5);
  date.setUTCMinutes(date.getUTCMinutes() + 30);
  // Get the components
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();

  // Determine AM or PM
  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12; // Convert to 12-hour format
  return `${formattedHours < 10 ? "0" + formattedHours : formattedHours}:${
    minutes < 10 ? "0" + minutes : minutes
  } ${period}`;
};

//for nav upload

export const saveUploadNavFileNames = (name, type, success) => {
  let fileNames = JSON.parse(localStorage.getItem("uploaded_nav_files"));
  if (!fileNames) {
    fileNames = [];
    fileNames.push({ name, date: new Date(), type, success });
    localStorage.setItem("uploaded_nav_files", JSON.stringify(fileNames));
    return;
  }
  fileNames.push({ name, date: new Date(), type, success });
  localStorage.setItem("uploaded_nav_files", JSON.stringify(fileNames));
};

export const getUploadedNavSavedFiles = () => {
  const fileNames =
    JSON.parse(localStorage.getItem("uploaded_nav_files")) || [];
  const todayDate = new Date().toISOString().split("T")[0];
  return fileNames.filter((el) => el.date.startsWith(todayDate));
};
