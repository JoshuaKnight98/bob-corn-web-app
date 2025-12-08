# bob-corn-web-app

Api for simulate a client buying corn.

**Endpoints:**

* auth/login
  Login endpoint receive object with 2 props: username, password
* store/getInfoClient/:clientId
  Endpoint for get info about client, how many corn bought and last date when did it.
* store/buyCorn
  Endpont for buy corn, 1 per minute.
