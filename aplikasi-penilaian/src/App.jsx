// src/App.jsx
import React, { useRef } from 'react';

function App() {
  
  const formRef = useRef(null);

  const students = Array.from({ length: 10 }, (_, i) => i + 1);
  const aspects = Array.from({ length: 4 }, (_, i) => i + 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = new FormData(formRef.current);
    const result = {};

    aspects.forEach(aspect => {
      result[`aspek_penilaian_${aspect}`] = {};
    });

    for (const [key, value] of formData.entries()) {
      const parts = key.split('_');
      const studentId = parts[1];
      const aspectId = parts[3];
      
      if (result[`aspek_penilaian_${aspectId}`]) {
        result[`aspek_penilaian_${aspectId}`][`mahasiswa_${studentId}`] = parseInt(value);
      }
    }
    console.log("Output JSON:", result);
    
    alert(JSON.stringify(result, null, 2));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Aplikasi Penilaian Mahasiswa</h1>

      <form ref={formRef} onSubmit={handleSubmit}>
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
            <thead>
                <tr>
                <th style={{ width: '200px' }}></th>
                {aspects.map((aspect) => (
                    <th key={aspect} style={{ padding: '10px', textAlign: 'center', fontWeight: 'normal' }}>
                    Aspek <br /> penilaian {aspect}
                    </th>
                ))}
                </tr>
            </thead>
            <tbody>
                {students.map((student) => (
                <tr key={student} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '15px 10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ 
                        width: '30px', 
                        height: '30px', 
                        borderRadius: '50%', 
                        backgroundColor: '#e0e0e0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff'
                    }}>👤</div>
                    Mahasiswa {student}
                    </td>
                    {aspects.map((aspect) => (
                    <td key={aspect} style={{ padding: '10px' }}>
                        <select
                        name={`mahasiswa_${student}_aspek_${aspect}`}
                        style={{ 
                            padding: '8px', 
                            width: '100%', 
                            border: '1px solid #ddd', 
                            borderRadius: '4px',
                            backgroundColor: 'white'
                        }}
                        defaultValue={1}
                        >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((val) => (
                            <option key={val} value={val}>
                            {val}
                            </option>
                        ))}
                        </select>
                    </td>
                    ))}
                </tr>
                ))}
            </tbody>
            </table>
        </div>

        <div style={{ textAlign: 'right', marginTop: '30px' }}>
          <button 
            type="submit" 
            style={{ 
                backgroundColor: 'black', 
                color: 'white', 
                padding: '12px 30px', 
                border: 'none', 
                cursor: 'pointer', 
                fontSize: '16px',
                borderRadius: '4px'
            }}
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;