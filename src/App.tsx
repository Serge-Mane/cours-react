import Messages from "./pages/Messages";

const MESSAGES=[
  {
    "id": "6941dd1e1ac60ae101e14883",
    "texte": "ea adipisicing elit minim sunt id deserunt sint do velit Lorem ut enim irure ea"
  },
  {
    "id": "6941dd1eb8f70fa5285c9fef",
    "texte": "laborum sit voluptate incididunt proident amet in duis excepteur dolore Lorem cupidatat incididunt amet ea"
  },
  {
    "id": "6941dd1e85a25fc729d769f1",
    "texte": "veniam officia esse consectetur minim cillum tempor sint enim reprehenderit fugiat esse elit ullamco voluptate"
  },
  {
    "id": "6941dd1edb325834a879bd1e",
    "texte": "nulla sunt aliquip ad consequat consectetur irure non duis ex amet dolore aliqua veniam ullamco"
  },
  {
    "id": "6941dd1e318e1f5eed02d859",
    "texte": "occaecat eu magna amet aute eiusmod consequat fugiat quis ipsum id exercitation esse aute cupidatat"
  },
  {
    "id": "6941dd1ed8e6caed50844f89",
    "texte": "et cillum ea velit magna reprehenderit dolor aute velit velit qui eu consequat mollit ad"
  },
  {
    "id": "6941dd1e9d617edeb94d512a",
    "texte": "ullamco ad dolor ex esse do labore proident cillum consectetur velit fugiat ex Lorem eu"
  },
];
function App() {
  return (
    <section>
           <Messages messages={MESSAGES}/>
 </section>
  );
}

export default App
