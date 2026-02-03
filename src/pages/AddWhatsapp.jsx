import { useState } from "react";
import { api } from "../api";

export default function AddWhatsapp() {
  const [form, setForm] = useState({
    name: "",
    link: "",
    category: "",
    country: "",
    language: "",
    tags: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      await api.post("/groups/add", {
        ...form,
        platform: "whatsapp"
      });
      alert("WhatsApp Group Added Successfully");
      setForm({
        name: "",
        link: "",
        category: "",
        country: "",
        language: "",
        tags: "",
        description: ""
      });
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="add-page">
      <div className="add-card">
        <h2>
          <i className="fa-brands fa-whatsapp"></i>
          Add WhatsApp Group
        </h2>

        <div className="form-group">
          <label>Group Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>WhatsApp Invite Link</label>
          <input name="link" value={form.link} onChange={handleChange} />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select name="category" onChange={handleChange}>
              <option value="">Select</option>
              <option>Friends</option>
              <option>Study</option>
              <option>Jobs</option>
              <option>Money</option>
            </select>
          </div>

          <div className="form-group">
            <label>Country</label>
            <select name="country" onChange={handleChange}>
              <option value="">Select</option>
              <option>India</option>
              <option>USA</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Language</label>
          <select name="language" onChange={handleChange}>
            <option value="">Select</option>
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        <div className="form-group">
          <label>Tags (comma separated)</label>
          <input name="tags" value={form.tags} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Group Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" onClick={submit}>
          Submit WhatsApp Group
        </button>
      </div>
    </div>
  );
}
