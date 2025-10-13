// src/pages/TemplateEditorPage.jsx
import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTemplates } from "../email-scheduler";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import "grapesjs-preset-newsletter";

export default function TemplateEditorPage() {
  const { id } = useParams();
  const { addTemplate, getTemplateById, updateTemplate } = useTemplates();
  const navigate = useNavigate();
  const editorRef = useRef(null);
  const containerRef = useRef(null);

  // New state for form fields
  const [templateName, setTemplateName] = useState("");
  const [category, setCategory] = useState("");
  const templateId = id;
  console.log(id)
  useEffect(() => {
    if (!containerRef.current) return;

    // Init GrapesJS
    editorRef.current = grapesjs.init({
      container: containerRef.current,
      height: "85vh",
      fromElement: false,
      storageManager: false,
      plugins: ["gjs-preset-newsletter"],
      pluginsOpts: { "gjs-preset-newsletter": {} },
    });

    // Load template in edit mode
    if (templateId !== "new") {
      // TODO: fetch template by ID from API
      getTemplateById(templateId).then(res => {
        const template = res.data.templateData;
        editorRef.current.setComponents(template.content);
        setTemplateName(template.name);
        setCategory(template.category);
      })

    } else {
      editorRef.current.setComponents(demoTemplate);
      setTemplateName("Welcome Template");
      setCategory("Marketing")
    }
  }, [id]);

  const handleSave = async () => {
    const editor = editorRef.current;
    const html = editor.getHtml();
    const css = editor.getCss();
    const content = html + `<style>${css}</style>`;

    if (!templateName.trim()) {
      alert("Template Name is required!");
      return;
    }

    const template = {
      name: templateName,
      category,
      content,  
    }

    if (templateId !== "new") {
      await updateTemplate(templateId, template)
    } else {
      await addTemplate(template);
    }
    navigate("/email-templates");
  };

  const demoTemplate = `
<table width="100%" cellspacing="0" cellpadding="0" border="0" align="center" style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
  <tr>
    <td align="center">
      <table width="600" cellspacing="0" cellpadding="0" border="0" style="background: #ffffff; border-radius: 6px; overflow: hidden; border: 1px solid #ddd;">
        
        <!-- Top Image (inside border) -->
        <tr>
          <td align="center" style="padding: 15px; background: #ffffff;">
            <img src="https://bankamcimagesv2.s3.ap-southeast-1.amazonaws.com/wmsEmail.jpeg" 
                 alt="Portfolio Report" 
                 width="200px" 
                 style="max-width: 600px; display: block;" />
          </td>
        </tr>

        <!-- Content -->
        <tr>
          <td style="padding: 20px; color: #333; font-size: 14px; line-height: 1.6;">

            <p>Dear <strong>{{clientName}}</strong>,</p>
            
            <p>Thank you for your patronage. Your <strong>Portfolio Report</strong> is ready. Please find attached.</p>
            
            <p>
              This service is based on existing information of investments with us.  
              In case of any discrepancy or related query, kindly get in touch with your Portfolio Manager or connect with the undersigned.
            </p>
            
            <p>Yours sincerely,</p>
            
            <p>
              <strong>BFC Capital Pvt Ltd</strong><br/>
              Email: <a href="mailto:customersupport@bfccapital.com" style="color:#0d6efd; text-decoration:none;">customersupport@bfccapital.com</a><br/>
              Mobile: <a href="tel:+917347700888" style="color:#0d6efd; text-decoration:none;">+91 73477 00888</a><br/>
              Tel: <a href="tel:05223514141" style="color:#0d6efd; text-decoration:none;">0522-3514141</a><br/>
              Website: <a href="https://bfccapital.com/" target="_blank" style="color:#0d6efd; text-decoration:none;">https://bfccapital.com/</a>
            </p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background: #f8f9fa; padding: 12px; text-align: center; font-size: 12px; color: #777;">
            <p style="margin: 0;">© 2025 BFC Capital Pvt Ltd. All rights reserved.</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
`;


  return (
    <main id="main" className="px-3 py-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-semibold mb-0">
          {id !== "new" ? "✏️ Edit Template" : "Create Template"}
        </h5>
        <button className="btn btn-sm btn-success" onClick={handleSave}>
          {templateId !== "new" ? "Update Template" : "Save Template"}
        </button>
      </div>

      {/* Template Metadata Form */}
      <div className="row mb-3">
        <div className="col-md-6">
          <label className="form-label">Template Name</label>
          <input
            type="text"
            className="form-control form-control-sm"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            placeholder="Enter template name"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Category</label>
          <input
            type="text"
            className="form-control form-control-sm"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter category (e.g. Marketing, Onboarding)"
          />
        </div>
      </div>

      {/* Editor */}
      <div className="row g-3">
        <div className="col-md-12">
          <div
            ref={containerRef}
            className="border rounded bg-white"
          ></div>
        </div>
      </div>
    </main>
  );
}
