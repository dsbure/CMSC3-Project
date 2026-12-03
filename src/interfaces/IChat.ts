export interface IChat {
  id: string;
  chatText: string;
  isSender: boolean;
  sent: Date;
};
export interface IChatData {
  [key: string]: IChat[];
}
