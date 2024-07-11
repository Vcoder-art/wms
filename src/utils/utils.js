export const isAlreadyRegister = (name) => {
  const fileNames = JSON.parse(localStorage.getItem("fileNames"));
  if (!fileNames) {
    return false;
  }
  return fileNames.includes(name);
};

export const saveFileName = (name) => {

  const expires = parseInt(localStorage.getItem("expires"));
  
  if (!expires) {
    localStorage.setItem("expires", Date.now() + 86400000);
  } else {
    if (expires < Date.now()) {
      
    }
  }

  let fileNames = JSON.parse(localStorage.getItem("fileNames"));
  if (!fileNames) {
    fileNames = [];
    fileNames.push(name);
    localStorage.setItem("fileNames", JSON.stringify(fileNames));
    return;
  }
  fileNames.push(name);
  localStorage.setItem("fileNames", JSON.stringify(fileNames));
};

