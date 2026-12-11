import api from '../services/api';
export default function ResourceCard({ resource, onDelete, isAdmin }) {
  const download = async () => {
    const response = await api.get(`/resources/${resource._id}/download`, { responseType: 'blob' });
    const url = URL.createObjectURL(response.data); const a = document.createElement('a');
    a.href = url; a.download = resource.fileName; a.click(); URL.revokeObjectURL(url);
  };
  return <div className="resource-card"><div className="pdf-icon">PDF</div><div className="resource-copy"><strong>{resource.title}</strong><span>{resource.fileName}</span></div><button className="button secondary small" onClick={download}>Download</button>{isAdmin && <button className="button danger small" onClick={() => onDelete(resource._id)}>Delete</button>}</div>;
}
