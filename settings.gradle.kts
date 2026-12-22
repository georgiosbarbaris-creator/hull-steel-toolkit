pluginManagement { repositories { google(); mavenCentral(); gradlePluginPortal() } }
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories { google(); mavenCentral() }
}
rootProject.name = "HullSteelToolkit"
include(":app")
include(":thermo")
include(":survivalapp")
project(":survivalapp").projectDir = file("native/android")
include(":overlandapp")
project(":overlandapp").projectDir = file("native/android-overland")
