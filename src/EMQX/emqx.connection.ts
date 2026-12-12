import chalk from "chalk";
import EMQXService from "../Modules/EMQX/exqx.service";

const EMQXConnection = async () => {
  try {
    // const result = await EMQXService.testEMQXConnection();
    await EMQXService.testEMQXConnection();

    console.log(chalk.green("EMQX Connected Successfully"));
    // console.log(result);
  } catch (error: any) {
    console.error(
      chalk.red("EMQX Connection Failed:"),
      error.response?.data || error.message
    );
  }
};

export default EMQXConnection;
