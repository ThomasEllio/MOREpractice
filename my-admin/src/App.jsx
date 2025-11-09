import {Admin, Resource,ListGuesser , EditGuesser, ShowGuesser} from "react-admin";
import { createTrailbaseProvider } from "./ra-trailbase.js";
import {AuthorList, AuthorEdit, AuthorCreate, AuthorShow} from "./Author";

const TRAILBASE_URL = "https://urban-waffle-97qv9pj4px6g3xvv6-4000.app.github.dev/";
const {dataProvider, authProvider} = await createTrailbaseProvider(TRAILBASE_URL);
const App = () => 
(
<Admin dataProvider={dataProvider} authProvider={authProvider} > 

<Resource name = "Author" list={AuthorList} edit={AuthorEdit} show={AuthorShow} create={AuthorCreate}/>
<Resource name = "User"  list={ListGuesser} />

</Admin>

);

export default App;