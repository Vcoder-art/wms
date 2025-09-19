// src/hooks/useTemplates.js
import { useState, useEffect } from "react";
import { http, Http } from "../http";

const STORAGE_KEY = "email_templates";

export function useTemplates() {
  const [templates, setTemplates] = useState([]);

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
  }, []);

  const saveTemplates = (newTemplate) => {
    console.log(newTemplate);
  };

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
      request.setBody({uniqueId:id,...updated});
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
      request.setBody({ uniqueId: id });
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
    saveTemplates(templates.filter((t) => t.id !== id));
  };

  return {
    templates,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    getTemplateById,
  };
}
