import { DataTable, DateField, List } from 'react-admin';
import { Edit, SimpleForm, TextInput } from 'react-admin';
import { Show, SimpleShowLayout, TextField, Create } from 'react-admin';

export const AuthorShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="AuthorName" />
            <TextField source="AuthorSurname" />
            <TextField source="Desctription" />
            <TextField source="Password" />
            <TextField source="Email" />
            <TextField source="PhoneNum" />
            <TextField source="profile_picture" />
            <TextField source="banned" />
        </SimpleShowLayout>
    </Show>
);


export const AuthorCreate = () => (
    <Create>
        <SimpleForm>
           
            <TextInput source="AuthorName" />
            <TextInput source="AuthorSurname" />
            <TextInput source="Desctription" />
            <TextInput source="Password" />
            <TextInput source="Email" />
            <TextInput source="PhoneNum" />
            <TextInput source="profile_picture" />
            <TextInput source="banned" />
        </SimpleForm>
    </Create>
);


export const AuthorEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="AuthorName" />
            <TextInput source="AuthorSurname" />
            <TextInput source="Desctription" />
            <TextInput source="Password" />
            <TextInput source="Email" />
            <TextInput source="PhoneNum" />
            <TextInput source="profile_picture" />
            <TextInput source="banned" />
        </SimpleForm>
    </Edit>
);


export const AuthorList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="AuthorName" />
            <DataTable.Col source="AuthorSurname" />
            <DataTable.Col source="Desctription" />
            <DataTable.Col source="Password" />
            <DataTable.Col source="Email" />
            <DataTable.Col source="PhoneNum" />
            <DataTable.Col source="banned">
                <DateField source="banned" />
            </DataTable.Col>
        </DataTable>
    </List>
);