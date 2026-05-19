
import { useContext } from "react";
import { BookContext } from "../../context/BookProvider";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadList from "../../component/listedBooks/ReadList";
import WishList from "../../component/listedBooks/WishList";

const Books = () => {
    
   const {stored,wishList} = useContext(BookContext)
console.log(stored,wishList,"context of book")
    return (
        <div className="container mx-auto my-3">
            {/* <h3>Read List : {stored.length}</h3>
            <h3>Wish List : {wishList.length}</h3> */}
             <Tabs>
    <TabList>
      <Tab>Read Books</Tab>
      <Tab>Wishlist Books</Tab>
    </TabList>

    <TabPanel>
      <ReadList></ReadList>
    </TabPanel>
    <TabPanel>
      <WishList></WishList>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;