import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LinearProgress } from '@mui/material';
import TeacherForm from './components/teacherForm';

const Edit = () => {
  const { teacherId } = useParams();
  const [teacher, setTeacher] = useState(null);

  console.log(teacherId);

  useEffect(() => {
    fetch(`http://localhost:9000/api/teachers/${teacherId}`)
      .then((response) => response.json())
      .then((data) => setTeacher(data));
  }, [teacherId]);

  if (!teacher) {
    return <LinearProgress />;
  }
  return <TeacherForm teacher={teacher} isEdit />;
};
export default Edit;
