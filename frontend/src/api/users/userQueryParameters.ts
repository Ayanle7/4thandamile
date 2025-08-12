import { PaginationProps } from "@/api";

// This is for /users endpoint query parameters
export type UserQueryParams = PaginationProps & {
  team_id?: number;         
  division_id?: number;     
  name?: string;          
  first_name?: string;      
  last_name?: string;       
  email?: string;          
  is_active?: boolean;      
  is_staff?: boolean;      
  created_before?: string;  
  created_after?: string;   
  ordering?: string;        
};