// constants/icon.tsx
import { Feather } from "@expo/vector-icons";

export const icon = {
    Home: (props: any) => <Feather name="home" size={24} {...props} />,
    Search: (props: any) => <Feather name="search" size={24} {...props} />,
    Likes: (props: any) => <Feather name="heart" size={24} {...props} />,
    Profile: (props: any) => <Feather name="user" size={24} {...props} />,
    AddProduct: (props: any) => <Feather name="plus" size={24} {...props} />,
};