import Content from "./components/Content";
import Form from "./components/Form";
import Images from "./components/Images";
import Logo from "./components/Logo";

export default function MainLayout() {
  return (
    <div
      className="relative p-8  text-center md:text-left bg-gray-900 text-white font-chivo bg-cover bg-center"
      style={{ backgroundImage: 'url("/image-host-m.jpg")' }}
    >
      {/* Black overlay for opacity */}
      <div className="absolute inset-0 bg-secondary-darkest opacity-80 z-0"></div>

      {/* Content goes here */}
      <div className="flex flex-col gap-10 relative z-10">
        <Logo />
        <Content />
        <Images />
        <Form />
      </div>
    </div>
  );
}
