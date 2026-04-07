import "./Link.css";

const Link = ({route}) => {
  // console.log(route);
  const { id, name, path } = route;
  // console.log(id);
  return (
    <li id={id} className="list-none mx-0.5 sm:mx-1 md:mx-3 lg:mx-5 px-2 md:px-0 hover:bg-teal-400">
      <a href={path}>{name}</a>
    </li>
  )
}

export default Link;