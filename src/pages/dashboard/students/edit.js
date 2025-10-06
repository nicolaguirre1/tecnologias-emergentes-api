import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LinearProgress } from '@mui/material';
import StudentForm from './components/studentForm';

const Edit = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);

  console.log(studentId);

  useEffect(() => {
    fetch(`http://localhost:9000/api/students/${studentId}`)
      .then((response) => response.json())
      .then((data) => setStudent(data));
  }, [studentId]);

  if (!student) {
    return <LinearProgress />;
  }
  return <StudentForm student={student} isEdit />;
};
export default Edit;
