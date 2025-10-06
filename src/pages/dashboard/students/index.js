// material-ui
import { Stack, Box, Button, Grid, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
// project import
import MainCard from 'components/MainCard';
import StudentActions from './components/studentActions';
// ant-design/icons
import { PlusOutlined } from '@ant-design/icons';
// react-router-dom
import { Link } from 'react-router-dom';

import { useEffect, useState } from 'react';

const Students = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    fetch('http://localhost:9000/api/students')
      .then((response) => response.json())
      .then((data) => setRows(data));
  }, []);

  return (
    <Stack spacing={3}>
      <Grid container direction="row-reverse">
        <Button size="small" variant="contained" component={Link} to="/students/create">
          <PlusOutlined style={{ marginRight: 5 }} /> Add Student
        </Button>
      </Grid>
      <MainCard title="Students">
        <Stack spacing={0.75} sx={{ mt: -1.5 }}>
          <Box sx={{ height: 'auto', width: '100%' }}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Document</TableCell>

                  <TableCell align="right">Name</TableCell>
                  <TableCell align="right">Last name</TableCell>
                  <TableCell align="right">Address</TableCell>
                  <TableCell align="right">Age</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.numberDocument} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell component="th" scope="row">
                      {row.numberDocument}
                    </TableCell>
                    <TableCell align="right">{row.name}</TableCell>
                    <TableCell align="right">{row.lastName}</TableCell>
                    <TableCell align="right">{row.address}</TableCell>
                    <TableCell align="right">{row.age}</TableCell>
                    <TableCell align="right">
                      <StudentActions studentId={row._id} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Stack>
      </MainCard>
    </Stack>
  );
};
export default Students;
