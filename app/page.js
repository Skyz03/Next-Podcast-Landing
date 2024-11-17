import Content from "./components/Content";
import Form from "./components/Form";
import Images from "./components/Images";
import Logo from "./components/Logo";

export default function TypographyExample() {
  return (
    <div className="p-8 flex flex-col gap-10 text-center bg-gray-900 text-white font-chivo">
      {/* <h1 className="text-preset-1 font-light uppercase">
        Pellentesque Aliquet Nibh Nec Urna. In Nisi Neque, Aliquet Vel.
      </h1>

      <p className="text-preset-2 font-light mt-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
        hendrerit.
      </p>

      <p className="text-preset-3 font-bold mt-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. In nisi neque,
        aliquet vel, dapibus id, mattis vel, nisi.
      </p> */}
      <Logo />
      <Content />
      <Images />
      <Form />
    </div>
  );
}
