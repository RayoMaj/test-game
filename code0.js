gdjs.Test_32SceneCode = {};
gdjs.Test_32SceneCode.localVariables = [];
gdjs.Test_32SceneCode.idToCallbackMap = new Map();
gdjs.Test_32SceneCode.GDPlayerObjects1= [];
gdjs.Test_32SceneCode.GDPlayerObjects2= [];
gdjs.Test_32SceneCode.GDPlayerObjects3= [];
gdjs.Test_32SceneCode.GDGround_9595TileObjects1= [];
gdjs.Test_32SceneCode.GDGround_9595TileObjects2= [];
gdjs.Test_32SceneCode.GDGround_9595TileObjects3= [];
gdjs.Test_32SceneCode.GDAppleObjects1= [];
gdjs.Test_32SceneCode.GDAppleObjects2= [];
gdjs.Test_32SceneCode.GDAppleObjects3= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects1= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects2= [];
gdjs.Test_32SceneCode.GDNewSpriteObjects3= [];
gdjs.Test_32SceneCode.GDEnemyObjects1= [];
gdjs.Test_32SceneCode.GDEnemyObjects2= [];
gdjs.Test_32SceneCode.GDEnemyObjects3= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2= [];
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2= [];
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3= [];
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1= [];
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects2= [];
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects3= [];
gdjs.Test_32SceneCode.GDConfettiObjects1= [];
gdjs.Test_32SceneCode.GDConfettiObjects2= [];
gdjs.Test_32SceneCode.GDConfettiObjects3= [];
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects1= [];
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects2= [];
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects3= [];
gdjs.Test_32SceneCode.GDGasObjects1= [];
gdjs.Test_32SceneCode.GDGasObjects2= [];
gdjs.Test_32SceneCode.GDGasObjects3= [];
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects1= [];
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects2= [];
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects3= [];
gdjs.Test_32SceneCode.GDBackgroundObjects1= [];
gdjs.Test_32SceneCode.GDBackgroundObjects2= [];
gdjs.Test_32SceneCode.GDBackgroundObjects3= [];
gdjs.Test_32SceneCode.GDDoorObjects1= [];
gdjs.Test_32SceneCode.GDDoorObjects2= [];
gdjs.Test_32SceneCode.GDDoorObjects3= [];


gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDAppleObjects1Objects = Hashtable.newFrom({"Apple": gdjs.Test_32SceneCode.GDAppleObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDApple_95959595JuiceObjects1Objects = Hashtable.newFrom({"Apple_Juice": gdjs.Test_32SceneCode.GDApple_9595JuiceObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Test_32SceneCode.GDEnemyObjects2});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRight_95959595WaypointObjects2Objects = Hashtable.newFrom({"Right_Waypoint": gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2});
gdjs.Test_32SceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Right_Waypoint"), gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects2Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDRight_95959595WaypointObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects2[i].returnVariable(gdjs.Test_32SceneCode.GDEnemyObjects2[i].getVariables().getFromIndex(0)).setString("left");
}
}
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Test_32SceneCode.GDEnemyObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeft_95959595WaypointObjects1Objects = Hashtable.newFrom({"Left_Waypoint": gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1});
gdjs.Test_32SceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDLeft_95959595WaypointObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].returnVariable(gdjs.Test_32SceneCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
}

}


};gdjs.Test_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Test_32SceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDEnemyObjects2.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDEnemyObjects2[i].getVariableString(gdjs.Test_32SceneCode.GDEnemyObjects2[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDEnemyObjects2[k] = gdjs.Test_32SceneCode.GDEnemyObjects2[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDEnemyObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects2[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Test_32SceneCode.GDEnemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDEnemyObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDEnemyObjects1[i].getVariableString(gdjs.Test_32SceneCode.GDEnemyObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDEnemyObjects1[k] = gdjs.Test_32SceneCode.GDEnemyObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDEnemyObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Test_32SceneCode.GDEnemyObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDConfettiObjects1Objects = Hashtable.newFrom({"Confetti": gdjs.Test_32SceneCode.GDConfettiObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects2});
gdjs.Test_32SceneCode.asyncCallback9554156 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects2Objects, 5, 0, "");
}
gdjs.Test_32SceneCode.localVariables.length = 0;
}
gdjs.Test_32SceneCode.idToCallbackMap.set(9554156, gdjs.Test_32SceneCode.asyncCallback9554156);
gdjs.Test_32SceneCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Test_32SceneCode.localVariables);
for (const obj of gdjs.Test_32SceneCode.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Test_32SceneCode.asyncCallback9554156(runtimeScene, asyncObjectsList)), 9554156, asyncObjectsList);
}
}

}


};gdjs.Test_32SceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Test_32SceneCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects1[k] = gdjs.Test_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDPlayerObjects1 */
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDConfettiObjects1Objects, (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Test_32SceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects = Hashtable.newFrom({"Enemy": gdjs.Test_32SceneCode.GDEnemyObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDGasObjects1Objects = Hashtable.newFrom({"Gas": gdjs.Test_32SceneCode.GDGasObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Test_32SceneCode.GDPlayerObjects1});
gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects = Hashtable.newFrom({"Door": gdjs.Test_32SceneCode.GDDoorObjects1});
gdjs.Test_32SceneCode.eventsList5 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Apple"), gdjs.Test_32SceneCode.GDAppleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDAppleObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDAppleObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Hunger_Meter"), gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1);
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDAppleObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDAppleObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Assets/Pickups/apple_bite.ogg", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1[i].getBehavior("Text").setText("I have eaten " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDApple_95959595JuiceObjects1Objects, (( gdjs.Test_32SceneCode.GDAppleObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDAppleObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDAppleObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDAppleObjects1[0].getCenterYInScene()), "");
}
}

}


{


gdjs.Test_32SceneCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Left_Waypoint"), gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1);
gdjs.copyArray(runtimeScene.getObjects("Right_Waypoint"), gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1[i].hide();
}
}
}

}


{


gdjs.Test_32SceneCode.eventsList4(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Test_32SceneCode.GDEnemyObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDEnemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDPlayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDPlayerObjects1[k] = gdjs.Test_32SceneCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Test_32SceneCode.GDEnemyObjects1 */
gdjs.Test_32SceneCode.GDGasObjects1.length = 0;

{for(var i = 0, len = gdjs.Test_32SceneCode.GDEnemyObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDEnemyObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDGasObjects1Objects, (( gdjs.Test_32SceneCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDEnemyObjects1[0].getCenterXInScene()), (( gdjs.Test_32SceneCode.GDEnemyObjects1.length === 0 ) ? 0 :gdjs.Test_32SceneCode.GDEnemyObjects1[0].getCenterYInScene()), "");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Test_32SceneCode.GDDoorObjects1);
{for(var i = 0, len = gdjs.Test_32SceneCode.GDDoorObjects1.length ;i < len;++i) {
    gdjs.Test_32SceneCode.GDDoorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Door"), gdjs.Test_32SceneCode.GDDoorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Test_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDPlayerObjects1Objects, gdjs.Test_32SceneCode.mapOfGDgdjs_9546Test_959532SceneCode_9546GDDoorObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Test_32SceneCode.GDDoorObjects1.length;i<l;++i) {
    if ( gdjs.Test_32SceneCode.GDDoorObjects1[i].getBehavior("Animation").getAnimationName() == "Open" ) {
        isConditionTrue_0 = true;
        gdjs.Test_32SceneCode.GDDoorObjects1[k] = gdjs.Test_32SceneCode.GDDoorObjects1[i];
        ++k;
    }
}
gdjs.Test_32SceneCode.GDDoorObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "End Screen", false);
}
}

}


};

gdjs.Test_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects1.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects2.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects3.length = 0;
gdjs.Test_32SceneCode.GDAppleObjects1.length = 0;
gdjs.Test_32SceneCode.GDAppleObjects2.length = 0;
gdjs.Test_32SceneCode.GDAppleObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects1.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects2.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects2.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects3.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects3.length = 0;
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects1.length = 0;
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects2.length = 0;
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects3.length = 0;
gdjs.Test_32SceneCode.GDGasObjects1.length = 0;
gdjs.Test_32SceneCode.GDGasObjects2.length = 0;
gdjs.Test_32SceneCode.GDGasObjects3.length = 0;
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects1.length = 0;
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects2.length = 0;
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects3.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;

gdjs.Test_32SceneCode.eventsList5(runtimeScene);
gdjs.Test_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Test_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects1.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects2.length = 0;
gdjs.Test_32SceneCode.GDGround_9595TileObjects3.length = 0;
gdjs.Test_32SceneCode.GDAppleObjects1.length = 0;
gdjs.Test_32SceneCode.GDAppleObjects2.length = 0;
gdjs.Test_32SceneCode.GDAppleObjects3.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Test_32SceneCode.GDNewSpriteObjects3.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects1.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects2.length = 0;
gdjs.Test_32SceneCode.GDEnemyObjects3.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDLeft_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects1.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects2.length = 0;
gdjs.Test_32SceneCode.GDRight_9595WaypointObjects3.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects1.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects2.length = 0;
gdjs.Test_32SceneCode.GDHunger_9595MeterObjects3.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects1.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects2.length = 0;
gdjs.Test_32SceneCode.GDConfettiObjects3.length = 0;
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects1.length = 0;
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects2.length = 0;
gdjs.Test_32SceneCode.GDApple_9595JuiceObjects3.length = 0;
gdjs.Test_32SceneCode.GDGasObjects1.length = 0;
gdjs.Test_32SceneCode.GDGasObjects2.length = 0;
gdjs.Test_32SceneCode.GDGasObjects3.length = 0;
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects1.length = 0;
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects2.length = 0;
gdjs.Test_32SceneCode.GDGoldenGreenBarObjects3.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Test_32SceneCode.GDBackgroundObjects3.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects1.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects2.length = 0;
gdjs.Test_32SceneCode.GDDoorObjects3.length = 0;


return;

}

gdjs['Test_32SceneCode'] = gdjs.Test_32SceneCode;
