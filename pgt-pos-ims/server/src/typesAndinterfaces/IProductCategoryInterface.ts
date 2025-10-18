import { Document, Types } from 'mongoose';

export interface IProductCategory extends Document {
  name: string;
  logoCategory?: string;
  parentCategory: Types.ObjectId | string;
}
