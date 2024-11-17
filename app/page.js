import Form from "./components/Form";

export default function TypographyExample() {
  return (
    <div className="p-8 bg-gray-900 text-white font-chivo">
      {/* Text Preset 1 - Chivo Light (All Uppercase) */}
      <h1 className="text-preset-1 font-light uppercase">
        Pellentesque Aliquet Nibh Nec Urna. In Nisi Neque, Aliquet Vel.
      </h1>

      {/* Text Preset 2 - Chivo Light */}
      <p className="text-preset-2 font-light mt-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
        hendrerit.
      </p>

      {/* Text Preset 3 - Chivo Bold */}
      <p className="text-preset-3 font-bold mt-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. In nisi neque,
        aliquet vel, dapibus id, mattis vel, nisi.
      </p>
      <Form />
    </div>
  );
}
