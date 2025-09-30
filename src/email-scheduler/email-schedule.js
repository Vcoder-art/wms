// src/hooks/useTemplates.js
import { useState, useEffect } from "react";
import { http, Http } from "../http";

export function useTemplates() {
  const [templates, setTemplates] = useState([]);
  const [counter,setCounter] = useState(0);

  useEffect(() => {
    const request = http.get(Http.apis.emailTemplateList);
    Http.loader(true);

    request.call({
      next: (response) => {
        setTemplates(response.data.data.templateList);
        Http.loader(false);
      },
      error: (error) => {
        Http.loader(false);
        setTemplates([]);
      },
    });
  }, [counter]);



  const addTemplate = (template) => {
    return new Promise((res, rej) => {
      let request = http.post(Http.apis.createEmailTemplate);
      request.setBody(template);
      Http.loader(true);
      request.call({
        next: (response) => {
          res(response.data);
          Http.loader(false);
        },
        error: (error) => {
          rej(error);
          Http.loader(false);
        },
      });
    });
  };

  const updateTemplate = (id, updated) => {
     return new Promise((res, rej) => {
      let request = http.post(Http.apis.updateEmailTemplate);
      request.setBody({templateId:id,...updated});
      Http.loader(true);
      request.call({
        next: (response) => {
          res(response.data);
          Http.loader(false);
        },
        error: (error) => {
          rej(error);
          Http.loader(false);
        },
      });
    });
  };

  const getTemplateById = (id) => {
    return new Promise((res, rej) => {
      let request = http.post(Http.apis.detailEmailTemplate);
      request.setBody({ templateId: id });
      Http.loader(true);
      request.call({
        next: (response) => {
          res(response.data);
          Http.loader(false);
        },
        error: (error) => {
          rej(error);
          Http.loader(false);
        },
      });
    });
  };
  
  

  const deleteTemplate = (id) => {
   const request = http.post(Http.apis.deleteTemplate)
   request.setBody({id})
   Http.loader(true)
    
   request.call({
    next:(response)=>{
       setCounter((prev)=>prev+1)
    },
    error:(error)=>{
       Http.loader(false)
    }
   })
  };

  return {
    templates,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    getTemplateById,
  };
}
