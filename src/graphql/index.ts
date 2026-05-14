import { userResolvers } from "../modules/user/user.resolvers";
import { userTypeDefs } from "../modules/user/user.typeDefs";


export const typeDefs = [userTypeDefs];
export const resolvers = [userResolvers];