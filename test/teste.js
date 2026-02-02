const axios = require('axios');

axios.get('http://localhost:3000/tasks')
  .then(response => {
    console.log(response.data);
  })
  .catch(error => {
    console.error(error);
  });
