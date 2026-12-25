// Ο επίσημος καθρέφτης της Google για το Maven Central μπαίνει πρώτος: το Maven Central κόβει τα GitHub runners (HTTP 429)
pluginManagement { repositories { google(); maven("https://maven-central.storage-download.googleapis.com/maven2/"); mavenCentral(); gradlePluginPortal() } }
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories { google(); maven("https://maven-central.storage-download.googleapis.com/maven2/"); mavenCentral() }
}
rootProject.name = "HullSteelToolkit"
include(":app")
include(":thermo")
include(":survivalapp")
project(":survivalapp").projectDir = file("native/android")
include(":overlandapp")
project(":overlandapp").projectDir = file("native/android-overland")
