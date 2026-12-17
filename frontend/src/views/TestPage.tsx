// frontend/src/views/TestPage.tsx
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";


const HELLO_QUERY = gql`
  query helloQuery {
    hello
  }
`;

export default function TestPage() {
  const { loading, error, data } = useQuery<{ hello: string }>(HELLO_QUERY);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h1>My Lovely Test Page</h1>
      <p>Data: {data.hello}</p>
    </div>
  );
}